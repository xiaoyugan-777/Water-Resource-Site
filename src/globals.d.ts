declare const L: typeof import("leaflet");
type LeafletMap = import("leaflet").Map;
type MapBounds = [[number, number], [number, number]];
type MapFeature<P> = import("geojson").Feature<import("geojson").Geometry, P>;
type MapFeatures<P> = import("geojson").FeatureCollection<import("geojson").Geometry, P>;
type IslandProperties = { isle: string; water: number; sqmi: number; totsqmi: number; 'st_area(shape)': number; 'st_perimeter(shape)': number; objectid: number };
type PlaceProperties = { name20: string; pop20: number; aland20: number; geoid20: string; awater20: number };
type WorkspacePanel = "explore" | "layers" | "details";
interface MapWorkspace extends HTMLElement {
  showWorkspacePanel?: (name: WorkspacePanel) => void;
}
type InspectLandCover = (point: import("leaflet").LatLng, placeName?: string, openPlace?: () => void) => boolean;

interface Window {
  caseStudyFilters: Record<string, CaseStudyOption[]>;
  caseStudyRecords: CaseStudyRecord[];
  HCDPRainfall?: RainfallApi;
  L?: typeof import("leaflet");
  attachMapClimate?: (root: MapWorkspace, map: LeafletMap) => void;
  attachMapLandCover?: (root: MapWorkspace, map: LeafletMap) => InspectLandCover;
  HAWAII_MAP_DATA?: { coast: MapFeatures<IslandProperties>; regions: MapFeatures<PlaceProperties> };
}

interface RainfallMetadata {
  bounds: MapBounds;
  width: number;
  height: number;
  period: string;
  status?: string;
  unit: string;
  source?: string;
  variable?: string;
  valueOffset?: number;
}
type RasterPixel = { x: number; y: number };
type ClimateRaster = { metadata: RainfallMetadata; pixels: Uint8ClampedArray };
type RainfallResult =
  | { status: "ok"; value: number; pixel: RasterPixel; metadata: RainfallMetadata }
  | { status: "no-data"; value: null; pixel: RasterPixel; metadata: RainfallMetadata }
  | { status: "out-of-bounds"; value: null; metadata: RainfallMetadata }
  | { status: "error"; value: null; error: unknown };
type RasterURLs = { metadataURL: string | URL; rasterURL: string | URL };
interface RainfallApi {
  syncMonths(key: string, local: string[]): Promise<string[]>;
  monthFolder(key: string, month: string, local: URL): URL;
  decodeRGB(red: number, green: number, blue: number): number | null;
  coordinateToPixel(lat: number, lng: number, metadata: RainfallMetadata): RasterPixel | null;
  createRainfallQuery(options: RasterURLs): {
    getMetadata(): Promise<RainfallMetadata>;
    getRaster(): Promise<ClimateRaster>;
    getRainfallAt(lat: number, lng: number): Promise<RainfallResult>;
  };
}
type CaseStudyOption = { label: string; count: number };
interface CaseStudyRecord {
  FieldName: string;
  AnswerType: string;
  DataType: string;
  Definition: string;
  Question: string;
}
