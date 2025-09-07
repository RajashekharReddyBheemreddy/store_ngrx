// create user type
export interface IUser {
  name?: string|null;
  uid: string | null;
  email: string | null;
  isLoading: boolean;
  error: string | null;
}
