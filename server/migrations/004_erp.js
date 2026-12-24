// Naqdi X ERP: point of sale, sales, inventory and accounting in one system. Yearly subscription.
export async function up(knex) {
  if (await knex('products').where({ slug: 'erp' }).first()) return;
  const f = (en, ar) => JSON.stringify({ en, ar });
  await knex('products').insert({
    kind: 'plan', slug: 'erp', name: 'Naqdi X ERP', name_ar: 'نظام نقدي إكس ERP', sort: 5, created_at: Date.now(),
    tagline: 'POS, sales, inventory and accounting in one system', tagline_ar: 'نقاط البيع والمبيعات والمخزون والمحاسبة في نظام واحد',
    price_yearly: 350, price_monthly: null, currency: 'KWD', highlighted: false, is_active: true,
    features: f(
      ['Point of sale with orders, returns and gifts', 'Sales invoices, recurring invoices and discount codes', 'Inventory items, units, stock transfers and stock reports', 'Purchase orders, purchase bills and suppliers', 'Manufacturing: items, manufacturers and orders', 'Accounting: chart of accounts, journal entries and general ledger', 'Income, expenses, vouchers and cash control', 'Multiple branches and cost centers', 'Warranty and exchange, delivery schedule and booked items', 'Arabic and English, light and dark mode'],
      ['نقطة بيع مع الطلبات والمرتجعات والهدايا', 'فواتير المبيعات والفواتير المتكررة وأكواد الخصم', 'الأصناف والوحدات وتحويلات المخزون وتقارير المخزون', 'أوامر الشراء وفواتير المشتريات والموردين', 'التصنيع: الأصناف والمصنعين والأوامر', 'المحاسبة: دليل الحسابات والقيود اليومية ودفتر الأستاذ', 'الإيرادات والمصروفات والسندات والتحكم بالنقد', 'فروع متعددة ومراكز تكلفة', 'الضمان والاستبدال وجدول التوصيل والأصناف المحجوزة', 'عربي وإنجليزي، ووضع فاتح وداكن'],
    ),
  });
}

export async function down(knex) {
  await knex('products').where({ slug: 'erp' }).del();
}
