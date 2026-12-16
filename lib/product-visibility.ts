// All queries using this predicate must alias Trade as t.
export const visiblePreorderSql = `(UPPER(RTRIM(LTRIM(ISNULL(t.productType, '')))) = 'PREORDER' OR RTRIM(LTRIM(t.Type_Name)) = 'Pre Order')
  AND UPPER(LTRIM(RTRIM(ISNULL(t.Trade_Type_Sts, '')))) <> 'S'
  AND UPPER(LTRIM(RTRIM(ISNULL(t.Trade_Type_Sts_Web, '')))) <> 'S'`;

export class ProductUnavailableError extends Error {
  constructor(public readonly tradeIds: string[]) {
    super('สินค้าบางรายการไม่เปิดให้สั่งจองแล้ว กรุณาตรวจสอบตะกร้าอีกครั้ง');
  }
}
