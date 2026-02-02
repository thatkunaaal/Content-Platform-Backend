type errorResponse = {
  success:  boolean,
  data: object|null,
  error: string
}

const ErrorResponse:errorResponse = {
  success: false,
  data: null,
  error: "ERROR_CODE",
};

export default ErrorResponse;
