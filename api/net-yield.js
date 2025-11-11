// api/net-yield.js

module.exports = (req, res) => {
    res.setHeader('Content-Type', 'application/json');
    res.setHeader('Access-Control-Allow-Origin', '*'); 

    // Les inputs doivent venir de la query string (GET)
    const { rental_income_annual, purchase_price, annual_fees } = req.query;

    const INCOME = parseFloat(rental_income_annual);
    const PRICE = parseFloat(purchase_price);
    const FEES = parseFloat(annual_fees); // Frais de gestion, taxes, assurances, etc.

    if (isNaN(INCOME) || isNaN(PRICE) || isNaN(FEES) || PRICE <= 0) {
        return res.status(400).json({ success: false, error: "Veuillez fournir des valeurs numériques valides pour tous les paramètres, et le prix d'achat doit être supérieur à zéro." });
    }

    // Calcul du Rendement Brut
    const grossYield = (INCOME / PRICE) * 100;
    
    // Calcul du Rendement Net (Le PVU)
    const netIncome = INCOME - FEES;
    const netYield = (netIncome / PRICE) * 100;
    
    // Arrondir les résultats
    const roundedGrossYield = Math.round(grossYield * 100) / 100;
    const roundedNetYield = Math.round(netYield * 100) / 100;
    const netProfit = Math.round(netIncome * 100) / 100;

    res.status(200).json({
        success: true,
        calculation_model: "Net Annual Yield (Income - Fees) / Price",
        summary: {
            purchase_price: PRICE,
            annual_rental_income: INCOME,
            total_annual_fees: FEES
        },
        results: {
            net_profit_annual: netProfit,
            gross_yield_percent: roundedGrossYield,
            net_yield_percent: roundedNetYield
        }
    });
};
