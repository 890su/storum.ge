import { cargoServices, inventoryServices, seasonalServices } from "../lib/storage-services";
import { inventory } from "./inventory";
import { oversizedPage } from "./oversized";
import { seasonalStorage } from "./seasonal";

export const segmentServices = [...inventoryServices, ...cargoServices, ...seasonalServices];
export type SegmentService = (typeof segmentServices)[number];
export const segmentStorage = { ...inventory, "oversized-storage": oversizedPage, ...seasonalStorage };
