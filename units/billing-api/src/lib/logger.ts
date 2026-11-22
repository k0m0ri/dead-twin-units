// Plain-text logger: "2026-11-22T10:00:00.000Z [INFO] billing: message key=value"
type Level = "INFO" | "WARN" | "ERROR";

export class Logger {
  constructor(
    private readonly scope: string,
    private readonly sink: (line: string) => void = (line) => console.log(line),
  ) {}

  info(message: string, ...context: Array<string | number>): void {
    this.write("INFO", message, context);
  }

  warn(message: string, ...context: Array<string | number>): void {
    this.write("WARN", message, context);
  }

  error(message: string, err?: unknown): void {
    this.write("ERROR", message, err instanceof Error ? [err.message] : []);
  }

  private write(level: Level, message: string, context: Array<string | number>): void {
    const suffix = context.length ? " " + context.join(" ") : "";
    this.sink(`${new Date().toISOString()} [${level}] ${this.scope}: ${message}${suffix}`);
  }
}
