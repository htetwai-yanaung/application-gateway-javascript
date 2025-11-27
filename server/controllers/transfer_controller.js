const { gateway } = require("../config");

class TransferController
{
    static async transfer(req, res){
        try {
            const { from_id, to_id, amount } = req.body;
            const contract = await gateway.getContract();
            const resultBytes = await contract.submitTransaction(
                'balanceTransfer',
                from_id,
                to_id,
                amount
            );

            const resultJson = JSON.stringify(JSON.parse(resultBytes), null, 2)
            res.json(JSON.parse(resultJson));

        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = TransferController;