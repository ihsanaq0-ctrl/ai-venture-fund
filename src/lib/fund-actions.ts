import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import {
  DEFAULT_CAMPAIGN,
  EMPTY_RAILS,
  type CampaignSettings,
  type CoinId,
  type ExchangeId,
  type InvestorLead,
  type LeadStatus,
  type LeadTrack,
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
  raast: string;
  btc: string;
  eth: string;
  sol: string;
  usdt: string;
  usdt_trc20: string;
  usdt_bep20: string;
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

type LeadRow = {
  id: string;
  name: string;
  email: string;
  organization: string;
  social_url: string;
  track: string;
  ticket_size: string;
  message: string;
  status: string;
  created_at: string | Date;
};

const COIN_IDS = new Set<CoinId>(["btc", "eth", "usdtTrc20", "usdtBep20", "usdt", "sol"]);
const EXCHANGE_IDS = new Set<ExchangeId>(["binance", "bitget", "okx", "bybit"]);
const STATUS_IDS = new Set<PledgeStatus>(["pending", "confirmed", "rejected"]);
const LEAD_TRACK_IDS = new Set<LeadTrack>(["safe", "pilot", "grant", "compute"]);
const LEAD_STATUS_IDS = new Set<LeadStatus>([
  "new",
  "contacted",
  "diligence",
  "committed",
  "archived",
]);

function mapRails(row?: RailsRow): Rails {
  if (!row) return EMPTY_RAILS;
  return {
    bankHolder: row.bank_holder ?? "",
    bankName: row.bank_name ?? "",
    routing: row.routing ?? "",
    account: row.account ?? "",
    iban: row.iban ?? "",
    raast: row.raast ?? "",
    btc: row.btc ?? "",
    eth: row.eth ?? "",
    sol: row.sol ?? "",
    usdt: row.usdt ?? "",
    usdtTrc20: row.usdt_trc20 ?? "",
    usdtBep20: row.usdt_bep20 ?? "",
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
  let method: MethodId = "bank";
  if (row.method === "crypto") method = "crypto";
  else if (row.method === "binance") method = "binance";
  else if (row.method === "bitget") method = "bitget";
  else if (row.method === "exchange") {
    method = row.asset === "binance" ? "binance" : "bitget";
  }

  const status = STATUS_IDS.has(row.status as PledgeStatus) ? (row.status as PledgeStatus) : "pending";
  const coin =
    method === "crypto" && row.asset && COIN_IDS.has(row.asset as CoinId)
      ? (row.asset as CoinId)
      : undefined;
  const exchange =
    method === "binance"
      ? "binance"
      : method === "bitget" && row.asset && EXCHANGE_IDS.has(row.asset as ExchangeId)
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

function mapLead(row: LeadRow): InvestorLead {
  const track = LEAD_TRACK_IDS.has(row.track as LeadTrack) ? (row.track as LeadTrack) : "safe";
  const status = LEAD_STATUS_IDS.has(row.status as LeadStatus)
    ? (row.status as LeadStatus)
    : "new";

  return {
    id: row.id,
    name: row.name,
    email: row.email,
    organization: row.organization ?? "",
    socialUrl: row.social_url ?? "",
    track,
    ticketSize: row.ticket_size ?? "",
    message: row.message ?? "",
    at:
      row.created_at instanceof Date
        ? row.created_at.toISOString()
        : String(row.created_at ?? new Date().toISOString()),
    status,
  };
}

async function hashCredentials(username: string, password: string): Promise<string> {
  const { createHash } = await import("node:crypto");
  return createHash("sha256")
    .update(`ihsan-fund:${username.trim()}:${password}`)
    .digest("hex");
}

async function verifyAdminAccess(
  sql: Awaited<ReturnType<(typeof import("@/lib/db"))["getSql"]>>,
  username?: string,
  password?: string,
): Promise<{ ok: true; adminUsername: string } | { ok: false }> {
  const rows = await sql<{ admin_username: string | null; admin_pin_hash: string | null }>`
    select admin_username, admin_pin_hash from campaign_settings where id = 1
  `;
  const storedUser = rows[0]?.admin_username?.trim() || "ihsan_admin";
  const storedHash = rows[0]?.admin_pin_hash ?? null;
  if (!storedHash || !username || !password) return { ok: false };
  if (username.trim() !== storedUser) return { ok: false };
  const candidate = await hashCredentials(username, password);
  const { timingSafeEqual } = await import("node:crypto");
  const a = Buffer.from(candidate, "hex");
  const b = Buffer.from(storedHash, "hex");
  if (a.length !== b.length || !timingSafeEqual(a, b)) {
    return { ok: false };
  }
  return { ok: true, adminUsername: storedUser };
}

// POST avoids CDN/browser GET caching so visitors always see newly saved Admin accounts.
export const getPublicFundData = createServerFn({ method: "POST" }).handler(
  async (): Promise<PublicFundData> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();

    const [campaignRows, railsRows, sumRows, noteRows] = await Promise.all([
      sql<CampaignRow>`select goal_amount, urgency_note, admin_pin_hash from campaign_settings where id = 1`,
      sql<RailsRow>`select bank_holder, bank_name, routing, account, iban, raast, btc, eth, sol, usdt, usdt_trc20, usdt_bep20, binance, bitget, okx, bybit from payment_rails where id = 1`,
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
  method: z.enum(["bank", "crypto", "binance", "bitget"]),
  coin: z.enum(["btc", "eth", "usdtTrc20", "usdtBep20", "usdt", "sol"]).optional(),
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
        : data.method === "binance"
          ? "binance"
          : data.method === "bitget"
            ? (data.exchange ?? "bitget")
            : null;

    const rows = await sql<DonationRow>`
      insert into donations (id, donor_name, amount, method, asset, tx_ref, note, status)
      values (${id}, ${data.name}, ${rounded}, ${data.method}, ${asset}, ${data.txRef}, ${data.note}, 'pending')
      returning id, donor_name, amount, method, asset, tx_ref, note, status, created_at
    `;
    return mapDonation(rows[0]);
  });

const inquirySchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(120),
  organization: z.string().trim().max(120).optional().default(""),
  socialUrl: z.string().trim().max(200).optional().default(""),
  track: z.enum(["safe", "pilot", "grant", "compute"]),
  ticketSize: z.string().trim().max(60).optional().default(""),
  message: z.string().trim().max(600).optional().default(""),
});

export const submitInvestorInquiry = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof inquirySchema>) => inquirySchema.parse(input))
  .handler(async ({ data }): Promise<InvestorLead> => {
    const { getSql } = await import("@/lib/db");
    const { randomUUID } = await import("node:crypto");
    const sql = await getSql();

    const id = randomUUID();
    const rows = await sql<LeadRow>`
      insert into investor_leads (
        id, name, email, organization, social_url, track, ticket_size, message, status
      )
      values (
        ${id}, ${data.name}, ${data.email}, ${data.organization}, ${data.socialUrl},
        ${data.track}, ${data.ticketSize}, ${data.message}, 'new'
      )
      returning id, name, email, organization, social_url, track, ticket_size, message, status, created_at
    `;
    return mapLead(rows[0]);
  });

const adminAuthInputSchema = z.object({
  username: z.string().max(80).optional(),
  password: z.string().max(128).optional(),
});

export type AdminDashboardResponse =
  | { locked: true; error?: string }
  | {
      locked: false;
      adminUsername: string;
      rails: Rails;
      campaign: CampaignSettings;
      donations: Pledge[];
      leads: InvestorLead[];
    };

export const getAdminDashboardData = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof adminAuthInputSchema>) => adminAuthInputSchema.parse(input))
  .handler(async ({ data }): Promise<AdminDashboardResponse> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();

    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) {
      return {
        locked: true,
        error: data.username || data.password ? "Invalid username or password." : undefined,
      };
    }

    const [campaignRows, railsRows, donationRows, leadRows] = await Promise.all([
      sql<CampaignRow>`select goal_amount, urgency_note, admin_pin_hash from campaign_settings where id = 1`,
      sql<RailsRow>`select bank_holder, bank_name, routing, account, iban, raast, btc, eth, sol, usdt, usdt_trc20, usdt_bep20, binance, bitget, okx, bybit from payment_rails where id = 1`,
      sql<DonationRow>`
        select id, donor_name, amount, method, asset, tx_ref, note, status, created_at
        from donations
        order by created_at desc
        limit 200
      `,
      sql<LeadRow>`
        select id, name, email, organization, social_url, track, ticket_size, message, status, created_at
        from investor_leads
        order by created_at desc
        limit 200
      `,
    ]);

    return {
      locked: false,
      adminUsername: auth.adminUsername,
      campaign: mapCampaign(campaignRows[0]),
      rails: mapRails(railsRows[0]),
      donations: donationRows.map(mapDonation),
      leads: leadRows.map(mapLead),
    };
  });

const railsSchema = z.object({
  username: z.string().max(80),
  password: z.string().max(128),
  rails: z.object({
    bankHolder: z.string().max(180),
    bankName: z.string().max(180),
    routing: z.string().max(180),
    account: z.string().max(180),
    iban: z.string().max(180),
    raast: z.string().max(180),
    btc: z.string().max(180),
    eth: z.string().max(180),
    sol: z.string().max(180),
    usdt: z.string().max(180),
    usdtTrc20: z.string().max(180),
    usdtBep20: z.string().max(180),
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
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

    const r = data.rails;
    const rows = await sql<RailsRow>`
      insert into payment_rails (
        id, bank_holder, bank_name, routing, account, iban, raast,
        btc, eth, sol, usdt, usdt_trc20, usdt_bep20, binance, bitget, okx, bybit, updated_at
      )
      values (
        1,
        ${r.bankHolder.trim()},
        ${r.bankName.trim()},
        ${r.routing.trim()},
        ${r.account.trim()},
        ${r.iban.trim()},
        ${r.raast.trim()},
        ${r.btc.trim()},
        ${r.eth.trim()},
        ${r.sol.trim()},
        ${r.usdt.trim()},
        ${r.usdtTrc20.trim()},
        ${r.usdtBep20.trim()},
        ${r.binance.trim()},
        ${r.bitget.trim()},
        ${r.okx.trim()},
        ${r.bybit.trim()},
        now()
      )
      on conflict (id) do update set
        bank_holder = excluded.bank_holder,
        bank_name = excluded.bank_name,
        routing = excluded.routing,
        account = excluded.account,
        iban = excluded.iban,
        raast = excluded.raast,
        btc = excluded.btc,
        eth = excluded.eth,
        sol = excluded.sol,
        usdt = excluded.usdt,
        usdt_trc20 = excluded.usdt_trc20,
        usdt_bep20 = excluded.usdt_bep20,
        binance = excluded.binance,
        bitget = excluded.bitget,
        okx = excluded.okx,
        bybit = excluded.bybit,
        updated_at = now()
      returning bank_holder, bank_name, routing, account, iban, raast, btc, eth, sol, usdt, usdt_trc20, usdt_bep20, binance, bitget, okx, bybit
    `;
    return mapRails(rows[0]);
  });

const campaignSchema = z.object({
  username: z.string().max(80),
  password: z.string().max(128),
  goalAmount: z.number().finite().min(100).max(10000000),
  urgencyNote: z.string().trim().min(4).max(320),
});

export const saveCampaignSettingsFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof campaignSchema>) => campaignSchema.parse(input))
  .handler(async ({ data }): Promise<CampaignSettings> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

    const goal = Math.round(data.goalAmount * 100) / 100;
    const rows = await sql<CampaignRow>`
      insert into campaign_settings (id, goal_amount, urgency_note, updated_at)
      values (1, ${goal}, ${data.urgencyNote}, now())
      on conflict (id) do update set
        goal_amount = excluded.goal_amount,
        urgency_note = excluded.urgency_note,
        updated_at = now()
      returning goal_amount, urgency_note, admin_pin_hash
    `;
    return mapCampaign(rows[0]);
  });

const updateCredentialsSchema = z.object({
  currentUsername: z.string().max(80),
  currentPassword: z.string().max(128),
  newUsername: z.string().trim().min(3).max(80),
  newPassword: z.string().min(6).max(128),
});

export const updateAdminCredentialsFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof updateCredentialsSchema>) =>
    updateCredentialsSchema.parse(input),
  )
  .handler(async ({ data }): Promise<{ adminUsername: string }> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.currentUsername, data.currentPassword);
    if (!auth.ok) throw new Error("Current admin credentials are incorrect.");

    const nextHash = await hashCredentials(data.newUsername, data.newPassword);
    await sql`
      update campaign_settings
      set
        admin_username = ${data.newUsername.trim()},
        admin_pin_hash = ${nextHash},
        updated_at = now()
      where id = 1
    `;
    return { adminUsername: data.newUsername.trim() };
  });

const manualIncomeSchema = z.object({
  username: z.string().max(80),
  password: z.string().max(128),
  name: z.string().trim().min(1).max(80),
  amount: z.number().finite().min(1).max(250000),
  method: z.enum(["bank", "crypto", "binance", "bitget"]),
  coin: z.enum(["btc", "eth", "usdtTrc20", "usdtBep20", "usdt", "sol"]).optional(),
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
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

    const id = randomUUID();
    const rounded = Math.round(data.amount * 100) / 100;
    const asset =
      data.method === "crypto"
        ? (data.coin ?? null)
        : data.method === "binance"
          ? "binance"
          : data.method === "bitget"
            ? (data.exchange ?? "bitget")
            : null;

    const rows = await sql<DonationRow>`
      insert into donations (id, donor_name, amount, method, asset, tx_ref, note, status)
      values (${id}, ${data.name}, ${rounded}, ${data.method}, ${asset}, ${data.txRef}, ${data.note}, 'confirmed')
      returning id, donor_name, amount, method, asset, tx_ref, note, status, created_at
    `;
    return mapDonation(rows[0]);
  });

const updateStatusSchema = z.object({
  username: z.string().max(80),
  password: z.string().max(128),
  id: z.string().min(1).max(80),
  status: z.enum(["pending", "confirmed", "rejected"]),
});

export const updateDonationStatusFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof updateStatusSchema>) => updateStatusSchema.parse(input))
  .handler(async ({ data }): Promise<Pledge> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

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
  username: z.string().max(80),
  password: z.string().max(128),
  id: z.string().min(1).max(80),
});

export const deleteDonationFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof deleteSchema>) => deleteSchema.parse(input))
  .handler(async ({ data }): Promise<{ deletedId: string }> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

    await sql`delete from donations where id = ${data.id}`;
    return { deletedId: data.id };
  });

const updateLeadStatusSchema = z.object({
  username: z.string().max(80),
  password: z.string().max(128),
  id: z.string().min(1).max(80),
  status: z.enum(["new", "contacted", "diligence", "committed", "archived"]),
});

export const updateInvestorLeadStatusFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof updateLeadStatusSchema>) => updateLeadStatusSchema.parse(input))
  .handler(async ({ data }): Promise<InvestorLead> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

    const rows = await sql<LeadRow>`
      update investor_leads
      set status = ${data.status}
      where id = ${data.id}
      returning id, name, email, organization, social_url, track, ticket_size, message, status, created_at
    `;
    if (!rows[0]) throw new Error("Lead not found");
    return mapLead(rows[0]);
  });

export const deleteInvestorLeadFn = createServerFn({ method: "POST" })
  .validator((input: z.infer<typeof deleteSchema>) => deleteSchema.parse(input))
  .handler(async ({ data }): Promise<{ deletedId: string }> => {
    const { getSql } = await import("@/lib/db");
    const sql = await getSql();
    const auth = await verifyAdminAccess(sql, data.username, data.password);
    if (!auth.ok) throw new Error("Unauthorized: invalid admin credentials.");

    await sql`delete from investor_leads where id = ${data.id}`;
    return { deletedId: data.id };
  });
