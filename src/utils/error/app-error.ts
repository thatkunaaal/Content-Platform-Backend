class AppError extends Error {
  explanation: string ;
  statusCodes: number;
  constructor(statusCodes: number, message: string) {
    super(message);
    this.statusCodes = statusCodes;
    this.explanation = message;
  }
}

export { AppError };
