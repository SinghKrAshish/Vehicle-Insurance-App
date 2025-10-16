export interface Login {
    loginId?: number;   // optional for create, present for update
    username: string;
    password: string;
    role?: 'UNDERWRITER' | 'ADMIN';
  }
  