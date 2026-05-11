// ms-usuarios/src/database/db.js

class Database {
  constructor() {
    if (!Database.instance) {
      // Aquí simulamos la conexión a usuarios_db
      this.connection = "Conexión activa a usuarios_db";
      Database.instance = this;
      console.log("------------------------------------------");
      console.log("DATABASE: Nueva instancia creada (Singleton)");
      console.log("------------------------------------------");
    }
    return Database.instance;
  }

  status() {
    return this.connection;
  }
}

// Exportamos una única instancia
const instance = new Database();
Object.freeze(instance);

module.exports = instance;