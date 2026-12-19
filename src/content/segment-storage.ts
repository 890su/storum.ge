import { inventoryServices, seasonalServices } from "../lib/storage-services";
import { inventory } from "./inventory";
import { seasonalStorage } from "./seasonal";

export const segmentServices = [...inventoryServices, ...seasonalServices];
export type SegmentService = (typeof segmentServices)[number];
export const segmentStorage = { ...inventory, ...seasonalStorage };
