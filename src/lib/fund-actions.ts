import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  DEFAULT_CAMPAIGN,
  EMPTY_RAILS,
  type CampaignSettings,
  type CoinId,
  type ExchangeId,
  type MethodId,
  type Pledge,
  type PledgeStatus,
  type PublicFundData,
  type Rails,
} from "./fund";

type CampaignRow = {
  goal_amount: string | number;
  urgency_note: string;
  admin_pin_hash: string | null;
};

type RailsRow = {
  bank_holder: string;
  bank_name: string;
  routing: string;
  account: string;
  iban: string;
  btc: string;
  eth: string;
  sol: string;
  usdt: string;
  usdt_trc20: string;
  binance: string;
  bitget: string;
  okx: string;
  bybit: string;
};

type DonationRow = {
  id: string;
  donor_name: string;
  amount: string | number;
  method: string;
  asset: string | null;
  tx_ref: string;
  note: string;
  status: string;
  created_at: string | Date;
};

const COIN_IDS = new Set<CoinId>(["btc", "eth", "sol", "usdt", "usdtTrc20"]);
const EXCHANGE_IDS = new Set<ExchangeId>(["binance", "bitget", "okx", "bybit"]);
const METHOD_IDS = new Set<MethodId>(["bank", "crypto", "exchange", "card"]);
const STATUS_IDS = new Set<PledgeStatus>(["pending", "confirmed", "rejected"]);

function mapRails(row?: RailsRow): Rails {
  if (!row) return EMPTY_RAILS;
  return {
    bankHolder: row.bank_holder ?? "",
    bankName: row.bank_name ?? "",
    routing: row.routing ?? "",
    account: row.account ?? "",
    iban: row.iban ?? "",
    btc: row.btc ?? "",
    eth: row.eth ?? "",
    sol: row.sol ?? "",
    usdt: row.usdt ?? "",
    usdtTrc20: row.usdt_trc20 ?? "",
    binance: row.binance ?? "",
    bitget: row.bitget ?? "",
    okx: row.okx ?? "",
    bybit: row.bybit ?? "",
  };
}

function mapCampaign(row?: CampaignRow): CampaignSettings {
  if (!row) return DEFAULT_CAMPAIGN;
  return {
    goalAmount: Number(row.goal_amount) || DEFAULT_CAMPAIGN.goalAmount,
    urgencyNote: row.urgency_note || DEFAULT_CAMPAIGN.urgencyNote,
    hasAdminPin: Boolean(row.admin_pin_hash),
  };
}

function mapDonation(row: DonationRow): Pledge {
  const method = METHOD_IDS.has(row.method as MethodId) ? (row.method as MethodId) : "card";
  const status = STATUS_IDS.has(row.status as PledgeStatus) ? (row.status as PledgeStatus) : "pending";
  const coin =
    method === "crypto" && row.asset && COIN_IDS.has(row.asset as CoinId)
      ? (row.asset as CoinId)
      : undefined;
  const exchange =
    method === "exchange" && row.asset && EXCHANGE_IDS.has(row.asset as ExchangeId)
      ? (row.asset as ExchangeId)
      : undefined;
  return {
    id: row.id,
    name: row.donor_name,
    amount: Number(row.amount) || 0,
    method,
    coin,
    exchange,
    txRef: row.tx_ref ?? "",
    note: row.note ?? "",
    at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at ?? new Date().toISOString()),
    status,
  };
}

async function hashPin(pin: string): Promise<string> {
  const { createHash } = await import("node:crypto");
  return createHash("sha256").update(`ihsan-fund:${pin}`).digest("hex");
}

async function verifyAdminAccess(
  sql: Awaited<ReturnType<(typeof import("@/lib/db"))["getSql"]>>,
  pin?: string,
): Promise<{ ok: true; hasPin: boolean } | { ok: false; hasPin: true }> {
  const rows = await sql<{ admin_pin_hash: string | null }>`
    select admin_pin_hash from campaign_settings where id = 1
  `;
  const stored = rows[0]?.admin_pin_hash ?? null;
  if (!stored) return { ok: true, hasPin: false };
  if (!pin) return { ok: false, hasPin: true };
  const candidate = await hashPin(pin);
  const { timingSafeEqual } = await import("node:crypto");
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(stored, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false, hasPin: true };
  }
  return { ok: true, hasPin: true };
}

export const getPublicFundData = createServerFn({ method: "GET" }).handler(
  async (): Promise<PublicFundData> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();

    const [campaignRows, railsRows, sumRows, noteRows] = await Promise.all([
      sql<CampaignRow>`select goal_amount, urgency_note, admin_pin_hash from campaign_settings where id = 1`,
      sql<RailsRow>`select bank_holder, bank_name, routing, account, iban, btc, eth, sol, usdt, usdt_trc20, binance, bitget, okx, bybit from payment_rails where id = 1`,
      sql<{ confirmed_total: string | number; pending_total: string | number; supporter_count: number }>`
        select
          coalesce(sum(case when status = 'confirmed' then amount else 0 end), 0) as confirmed_total,
          coalesce(sum(case when status = 'pending' then amount else 0 end), 0) as pending_total,
          count(*) filter (where status != 'rejected') as supporter_count
        from donations
      `,
      sql<DonationRow>`
        select id, donor_name, amount, method, asset, tx_ref, note, status, created_at
        from donations
        where status != 'rejected'
        order by created_at desc
        limit 12
      `,
    ]);

    return {
      campaign: mapCampaign(campaignRows[0]),
      rails: mapRails(railsRows[0]),
      confirmedTotal: Number(sumRows[0]?.confirmed_total ?? 0),
      pendingTotal: Number(sumRows[0]?.pending_total ?? 0),
      supporterCount: Number(sumRows[0]?.supporter_count ?? 0),
      recentNotes: noteRows.map(mapDonation),
    };
  },
);

const contributionSchema = z.object({
  name: z.string().trim().min(2).max(80),
  amount: z.number().finite().min(1).max(250000),
  method: z.enum(["bank", "crypto", "exchange", "card"]),
  coin: z.enum(["btc", "eth", "sol", "usdt", "usdtTrc20"]).optional(),
  exchange: z.enum(["binance", "bitget", "okx", "bybit"]).optional(),
  txRef: z.string().trim().max(120).optional().default(""),
  note: z.string().trim().max(280).optional().default(""),
});

export const submitContribution = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof contributionSchema>) => contributionSchema.parse(input))
  .handler(async ({ data }): Promise<Pledge> => {
    const { getSql } = await import("@/lib/db");
    const { randomUUID } = await import("node:crypto");
    const sql = await getSql();

    const id = randomUUID();
    const rounded = Math.round(data.amount * 100) / 100;
    const asset =
      data.method === "crypto"
        ? (data.coin ?? null)
        : data.method === "exchange"
          ? (data.exchange ?? null)
          : null;

    const rows = await sql<DonationRow>`
      insert into donations (id, donor_name, amount, method, asset, tx_ref, note, status)
      values (${id}, ${data.name}, ${rounded}, ${data.method}, ${asset}, ${data.txRef}, ${data.note}, 'pending')
      returning id, donor_name, amount, method, asset, tx_ref, note, status, created_at
    `;
    return mapDonation(rows[0]);
  });

const pinInputSchema = z.object({
  pin: z.string().max(64).optional(),
});

export type AdminDashboardResponse =
  | { locked: true; hasAdminPin: true; error?: string }
  | {
      locked: false;
      hasAdminPin: boolean;
      rails: Rails;
      campaign: CampaignSettings;
      donations: Pledge[];
    };

export const getAdminDashboardData = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof pinInputSchema>) => pinInputSchema.parse(input))
  .handler(async ({ data }): Promise<AdminDashboardResponse> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();

    const auth = await verifyAdminAccess(sql, data.pin);
    if (!auth.ok) {
      return {
        locked: true,
        hasAdminPin: true,
        error: data.pin ? "Incorrect Admin PIN." : undefined,
      };
    }

    const [campaignRows, railsRows, donationRows] = await Promise.all([
      sql<CampaignRow>`select goal_amount, urgency_note, admin_pin_hash from campaign_settings where id = 1`,
      sql<RailsRow>`select bank_holder, bank_name, routing, account, iban, btc, eth, sol, usdt, usdt_trc20, binance, bitget, okx, bybit from payment_rails where id = 1`,
      sql<DonationRow>`
        select id, donor_name, amount, method, asset, tx_ref, note, status, created_at
        from donations
        order by created_at desc
        limit 200
      `,
    ]);

    return {
      locked: false,
      hasAdminPin: auth.hasPin,
      campaign: mapCampaign(campaignRows[0]),
      rails: mapRails(railsRows[0]),
      donations: donationRows.map(mapDonation),
    };
  });

const railsSchema = z.object({
  pin: z.string().max(64).optional(),
  rails: z.object({
    bankHolder: z.string().max(180),
    bankName: z.string().max(180),
    routing: z.string().max(180),
    account: z.string().max(180),
    iban: z.string().max(180),
    btc: z.string().max(180),
    eth: z.string().max(180),
    sol: z.string().max(180),
    usdt: z.string().max(180),
    usdtTrc20: z.string().max(180),
    binance: z.string().max(180),
    bitget: z.string().max(180),
    okx: z.string().max(180),
    bybit: z.string().max(180),
  }),
});

export const savePaymentRailsFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof railsSchema>) => railsSchema.parse(input))
  .handler(async ({ data }): Promise<Rails> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.pin);
    if (!auth.ok) throw new Error("Unauthorized: invalid Admin PIN");

    const r = data.rails;
    const rows = await sql<RailsRow>`
      update payment_rails
      set
        bank_holder = ${r.bankHolder.trim()},
        bank_name = ${r.bankName.trim()},
        routing = ${r.routing.trim()},
        account = ${r.account.trim()},
        iban = ${r.iban.trim()},
        btc = ${r.btc.trim()},
        eth = ${r.eth.trim()},
        sol = ${r.sol.trim()},
        usdt = ${r.usdt.trim()},
        usdt_trc20 = ${r.usdtTrc20.trim()},
        binance = ${r.binance.trim()},
        bitget = ${r.bitget.trim()},
        okx = ${r.okx.trim()},
        bybit = ${r.bybit.trim()},
        updated_at = now()
      where id = 1
      returning bank_holder, bank_name, routing, account, iban, btc, eth, sol, usdt, usdt_trc20, binance, bitget, okx, bybit
    `;
    return mapRails(rows[0]);
  });

const campaignSchema = z.object({
  pin: z.string().max(64).optional(),
  goalAmount: z.number().finite().min(100).max(10000000),
  urgencyNote: z.string().trim().min(4).max(320),
});

export const saveCampaignSettingsFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof campaignSchema>) => campaignSchema.parse(input))
  .handler(async ({ data }): Promise<CampaignSettings> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.pin);
    if (!auth.ok) throw new Error("Unauthorized: invalid Admin PIN");

    const rows = await sql<CampaignRow>`
      update campaign_settings
      set
        goal_amount = ${Math.round(data.goalAmount * 100) / 100},
        urgency_note = ${data.urgencyNote},
        updated_at = now()
      where id = 1
      returning goal_amount, urgency_note, admin_pin_hash
    `;
    return mapCampaign(rows[0]);
  });

const updatePinSchema = z.object({
  currentPin: z.string().max(64).optional(),
  newPin: z.string().trim().max(64),
});

export const updateAdminPinFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof updatePinSchema>) => updatePinSchema.parse(input))
  .handler(async ({ data }): Promise<{ hasAdminPin: boolean }> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.currentPin);
    if (!auth.ok) throw new Error("Current Admin PIN is incorrect.");

    const nextHash = data.newPin ? await hashPin(data.newPin) : null;
    await sql`
      update campaign_settings
      set admin_pin_hash = ${nextHash}, updated_at = now()
      where id = 1
    `;
    return { hasAdminPin: Boolean(nextHash) };
  });

const manualIncomeSchema = z.object({
  pin: z.string().max(64).optional(),
  name: z.string().trim().min(1).max(80),
  amount: z.number().finite().min(1).max(250000),
  method: z.enum(["bank", "crypto", "exchange", "card"]),
  coin: z.enum(["btc", "eth", "sol", "usdt", "usdtTrc20"]).optional(),
  exchange: z.enum(["binance", "bitget", "okx", "bybit"]).optional(),
  txRef: z.string().trim().max(120).optional().default(""),
  note: z.string().trim().max(280).optional().default(""),
});

export const addManualIncomeFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof manualIncomeSchema>) => manualIncomeSchema.parse(input))
  .handler(async ({ data }): Promise<Pledge> => {
    const { getSql } = await import("@/lib/db");
    const { randomUUID } = await import("node:crypto");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.pin);
    if (!auth.ok) throw new Error("Unauthorized: invalid Admin PIN");

    const id = randomUUID();
    const rounded = Math.round(data.amount * 100) / 100;
    const asset =
      data.method === "crypto"
        ? (data.coin ?? null)
        : data.method === "exchange"
          ? (data.exchange ?? null)
          : null;

    const rows = await sql<DonationRow>`
      insert into donations (id, donor_name, amount, method, asset, tx_ref, note, status)
      values (${id}, ${data.name}, ${rounded}, ${data.method}, ${asset}, ${data.txRef}, ${data.note}, 'confirmed')
      returning id, donor_name, amount, method, asset, tx_ref, note, status, created_at
    `;
    return mapDonation(rows[0]);
  });

const updateStatusSchema = z.object({
  pin: z.string().max(64).optional(),
  id: z.string().min(1).max(80),
  status: z.enum(["pending", "confirmed", "rejected"]),
});

export const updateDonationStatusFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof updateStatusSchema>) => updateStatusSchema.parse(input))
  .handler(async ({ data }): Promise<Pledge> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.pin);
    if (!auth.ok) throw new Error("Unauthorized: invalid Admin PIN");

    const rows = await sql<DonationRow>`
      update donations
      set status = ${data.status}
      where id = ${data.id}
      returning id, donor_name, amount, method, asset, tx_ref, note, status, created_at
    `;
    if (!rows[0]) throw new Error("Entry not found");
    return mapDonation(rows[0]);
  });

const deleteSchema = z.object({
  pin: z.string().max(64).optional(),
  id: z.string().min(1).max(80),
});

export const deleteDonationFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof deleteSchema>) => deleteSchema.parse(input))
  .handler(async ({ data }): Promise<{ deletedId: string }> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.pin);
    if (!auth.ok) throw new Error("Unauthorized: invalid Admin PIN");

    await sql`delete from donations where id = ${data.id}`;
    return { deletedId: data.id };
  });
