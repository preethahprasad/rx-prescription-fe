export interface Prescription {
  readonly id: number;
  readonly name: string;
  readonly dosage: string;
  readonly doctor: string;
  readonly date: string;
  readonly price: number;
  readonly category: string;
}
