declare module "qrcode" {
  export function toString(
    text: string,
    options?: {
      type?: "svg" | "terminal" | "utf8";
      margin?: number;
      width?: number;
      color?: { dark?: string; light?: string };
    },
  ): Promise<string>;
}
