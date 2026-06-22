export type IIntegrationSystem = {
  id: string;
  logo: string;
  title: string;
  content: string;
  totalViews: number;
  info: string[];
  connect: (token: string, restaurantName: string) => Promise<void>;
  disConnect: () => Promise<void>;
};
