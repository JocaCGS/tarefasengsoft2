class Logger {
  constructor() {
    if (Logger.instance) {
      return Logger.instance; 
    }

    this.logs = [];
    Logger.instance = this; 
  }

  addLog(mensagem) {
    const timestamp = new Date().toLocaleTimeString();
    this.logs.push(`[${timestamp}] ${mensagem}`);
  }

  showLogs() {
    console.log("=== LOGS DO SISTEMA ===");
    this.logs.forEach(log => console.log(log));
  }
}

// TESTE //

const logger1 = new Logger();
logger1.addLog("Log num 1: wow");   

const logger2 = new Logger();
logger2.addLog("Log num 2: nice");

logger2.addLog("Log num 3: dog");

logger1.showLogs();

console.log(logger1 === logger2);
