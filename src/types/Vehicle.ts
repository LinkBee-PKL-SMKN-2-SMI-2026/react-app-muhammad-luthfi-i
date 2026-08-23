export type Vehicle = {
  id: string;
  name: string;
  brand: string;
  plateNumber: string;
  transmission: "MANUAL" | "AUTOMATIC";
  category: {
    id: number;
    name: string;
  };
};