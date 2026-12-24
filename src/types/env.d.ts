declare namespace NodeJS {
  interface ProcessEnv {
    GITHUB_TOKEN?: string;
    RESEND_API_KEY?: string;
    CONTACT_TO_EMAIL?: string;
    CONTACT_FROM_EMAIL?: string;
  }
}
