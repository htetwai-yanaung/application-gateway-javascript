const { gateway } = require("../config");

class UserController
{
    static async create(req, res){
        try {
            const { id, name, balance } = req.body;
            const args = [
                String(id),
                String(name),
                String(balance),
            ];
    
            const contract = await gateway.getContract();
            await contract.submitTransaction('createUser', id, name, balance);
    
            res.json({ message: "User created successfully", id });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async get(req, res){
        try {
            const contract = await gateway.getContract();
            const resultBytes = await contract.evaluateTransaction(
                "getUser",
                req.params.id
            );
    
            const resultJson = JSON.stringify(JSON.parse(resultBytes), null, 2)
            res.json(JSON.parse(resultJson));
        } catch (err) {
            res.status(404).json({ error: err.message });
        }
    }

    static async getAll(req, res){
        try {
            const contract = await gateway.getContract();
            const resultBytes = await contract.evaluateTransaction("getAllUsers");
            
            const resultJson = JSON.stringify(JSON.parse(resultBytes), null, 2)
            res.json(JSON.parse(resultJson));
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async update(req, res){
        try {
            const { id, name, balance } = req.body;
            const contract = await gateway.getContract();
            await contract.submitTransaction(
                "updateUser",
                id,
                name,
                balance
            );
    
            res.json({ message: "User updated successfully" });
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }

    static async delete(req, res){
        try {
            const id = req.query.id;
            const contract = await gateway.getContract();
            await contract.submitTransaction("deleteUser", id);

            res.json({ message: "User deleted successfully"});
        } catch (err) {
            res.status(500).json({ error: err.message });
        }
    }
}

module.exports = UserController;