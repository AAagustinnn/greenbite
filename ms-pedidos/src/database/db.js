class DatabasePedidos {
    constructor() {
        if (!DatabasePedidos.instance) {
            this.connection = "Conexión activa a pedidos_db";
            DatabasePedidos.instance = this;
            console.log("DATABASE PEDIDOS: Nueva instancia creada (Singleton)");
        }
        return DatabasePedidos.instance;
    }

    status() {
        return this.connection;
    }
}

const instance = new DatabasePedidos();
Object.freeze(instance);

module.exports = instance;