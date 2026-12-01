export interface Farm { id:string; name:string; location:string; areaHectares:number; ownerId:string; createdAt:string; updatedAt:string; }
export interface Field { id:string; farmId:string; name:string; areaHectares:number; description:string|null; }
export type SectorStatus='ACTIVE'|'INACTIVE'|'MAINTENANCE';
export interface Sector { id:string; fieldId:string; name:string; areaHectares:number; status:SectorStatus; }
export type CropStatus='PLANTED'|'GROWING'|'HARVESTED'|'INACTIVE';
export interface Crop { id:string; sectorId:string; name:string; variety:string|null; plantedAt:string; status:CropStatus; }
