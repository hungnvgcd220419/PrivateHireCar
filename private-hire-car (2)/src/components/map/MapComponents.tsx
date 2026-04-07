"use client";

import {
  Children,
  isValidElement,
  type ReactNode,
  useEffect,
  useMemo,
  useState,
} from "react";
import { renderToStaticMarkup } from "react-dom/server";
import { MapContainer, Marker, Polyline, Popup, TileLayer, useMap as useLeafletMap } from "react-leaflet";
import L, { type DivIcon, type LeafletMouseEvent } from "leaflet";
import { Minus, Plus, Locate, Maximize } from "lucide-react";

type MapProps = {
  children?: ReactNode;
  className?: string;
  center?: [number, number]; // [lng, lat]
  zoom?: number;
};

type MarkerContentProps = {
  children?: ReactNode;
  className?: string;
};

type MarkerPopupProps = {
  children: ReactNode;
  className?: string;
};

type MapMarkerProps = {
  longitude: number;
  latitude: number;
  children: ReactNode;
  onClick?: (e: MouseEvent) => void;
  onMouseEnter?: (e: MouseEvent) => void;
  onMouseLeave?: (e: MouseEvent) => void;
  draggable?: boolean;
  onDragEnd?: (lngLat: { lng: number; lat: number }) => void;
};

type MapControlsProps = {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
  showZoom?: boolean;
  showLocate?: boolean;
  showFullscreen?: boolean;
  className?: string;
  onLocate?: (coords: { longitude: number; latitude: number }) => void;
};

type MapRouteProps = {
  coordinates: [number, number][]; // [lng, lat]
  color?: string;
  width?: number;
  opacity?: number;
  dashArray?: [number, number];
};

const positionClasses = {
  "top-left": "top-2 left-2",
  "top-right": "top-2 right-2",
  "bottom-left": "bottom-2 left-2",
  "bottom-right": "bottom-10 right-2",
};

function LngLatController({ center, zoom }: { center: [number, number]; zoom: number }) {
  const map = useLeafletMap();

  useEffect(() => {
    map.flyTo([center[1], center[0]], zoom, {
      duration: 1.2,
      easeLinearity: 0.25,
    });
  }, [center[0], center[1], zoom, map]);

  return null;
}

function MapResizeController() {
  const map = useLeafletMap();

  useEffect(() => {
    const timer = window.setTimeout(() => {
      map.invalidateSize();
    }, 50);

    const onResize = () => map.invalidateSize();
    window.addEventListener("resize", onResize);

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("resize", onResize);
    };
  }, [map]);

  return null;
}

function Map({ children, className = "", center = [-0.1278, 51.5074], zoom = 12 }: MapProps) {
  const latLngCenter: [number, number] = [center[1], center[0]];

  return (
    <div className={`w-full h-full relative ${className}`}>
      <MapContainer
        center={latLngCenter}
        zoom={zoom}
        style={{ height: "100%", width: "100%" }}
        scrollWheelZoom
        zoomControl={false}
      >
        <LngLatController center={center} zoom={zoom} />
        <MapResizeController />
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors &copy; <a href="https://carto.com/">CARTO</a>'
          url="https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png"
          subdomains={["a", "b", "c", "d"]}
        />
        {children}
      </MapContainer>
    </div>
  );
}

function DefaultMarkerIcon() {
  return <div className="relative h-4 w-4 rounded-full border-2 border-white bg-blue-500 shadow-lg" />;
}

function MarkerContent({ children }: MarkerContentProps) {
  return <>{children}</>;
}

function MarkerPopup({ children }: MarkerPopupProps) {
  return <>{children}</>;
}

function buildDivIcon(content: ReactNode): DivIcon {
  const html = renderToStaticMarkup(
    <div className="relative cursor-pointer">
      {content || <DefaultMarkerIcon />}
    </div>
  );

  return L.divIcon({
    html,
    className: "",
    iconSize: [40, 40],
    iconAnchor: [20, 20],
  });
}

function MapMarker({ longitude, latitude, children, onClick, onMouseEnter, onMouseLeave, draggable = false, onDragEnd }: MapMarkerProps) {
  const childArray = Children.toArray(children);

  let markerContent: ReactNode = null;
  let markerPopup: ReactNode = null;
  let popupClassName = "";

  childArray.forEach((child) => {
    if (!isValidElement(child)) {
      return;
    }

    if (child.type === MarkerContent) {
      markerContent = child.props.children;
    }

    if (child.type === MarkerPopup) {
      markerPopup = child.props.children;
      popupClassName = child.props.className || "";
    }
  });

  const icon = useMemo(() => buildDivIcon(markerContent), [markerContent]);

  return (
    <Marker
      position={[latitude, longitude]}
      icon={icon}
      draggable={draggable}
      eventHandlers={{
        click: (e: LeafletMouseEvent) => onClick?.(e.originalEvent as MouseEvent),
        mouseover: (e: LeafletMouseEvent) => onMouseEnter?.(e.originalEvent as MouseEvent),
        mouseout: (e: LeafletMouseEvent) => onMouseLeave?.(e.originalEvent as MouseEvent),
        dragend: (e) => {
          if (!onDragEnd) {
            return;
          }
          const position = e.target.getLatLng();
          onDragEnd({ lng: position.lng, lat: position.lat });
        },
      }}
    >
      {markerPopup && (
        <Popup closeButton={false} offset={[0, -16]}>
          <div className={`relative rounded-lg border bg-white p-3 shadow-lg ${popupClassName}`.trim()}>
            {markerPopup}
          </div>
        </Popup>
      )}
    </Marker>
  );
}

function MapControls({ position = "bottom-right", showZoom = true, showLocate = false, showFullscreen = false, className = "", onLocate }: MapControlsProps) {
  const map = useLeafletMap();
  const [waitingForLocation, setWaitingForLocation] = useState(false);

  return (
    <div className={`absolute z-[500] flex flex-col gap-1.5 ${positionClasses[position]} ${className}`}>
      {showZoom && (
        <div className="flex flex-col rounded-md border border-gray-200 bg-white shadow-sm overflow-hidden">
          <button
            onClick={() => map.zoomIn()}
            aria-label="Zoom in"
            type="button"
            className="flex items-center justify-center w-8 h-8 hover:bg-gray-100 transition-colors"
          >
            <Plus className="w-4 h-4" />
          </button>
          <div className="border-t border-gray-200"></div>
          <button
            onClick={() => map.zoomOut()}
            aria-label="Zoom out"
            type="button"
            className="flex items-center justify-center w-8 h-8 hover:bg-gray-100 transition-colors"
          >
            <Minus className="w-4 h-4" />
          </button>
        </div>
      )}

      {showLocate && (
        <div className="flex flex-col rounded-md border border-gray-200 bg-white shadow-sm overflow-hidden">
          <button
            onClick={() => {
              setWaitingForLocation(true);
              if (!("geolocation" in navigator)) {
                setWaitingForLocation(false);
                return;
              }
              navigator.geolocation.getCurrentPosition(
                (pos) => {
                  const coords = {
                    longitude: pos.coords.longitude,
                    latitude: pos.coords.latitude,
                  };
                  map.flyTo([coords.latitude, coords.longitude], 14, { duration: 1.2 });
                  onLocate?.(coords);
                  setWaitingForLocation(false);
                },
                () => {
                  setWaitingForLocation(false);
                }
              );
            }}
            aria-label="Find my location"
            disabled={waitingForLocation}
            type="button"
            className="flex items-center justify-center w-8 h-8 hover:bg-gray-100 transition-colors disabled:opacity-50"
          >
            <Locate className="w-4 h-4" />
          </button>
        </div>
      )}

      {showFullscreen && (
        <div className="flex flex-col rounded-md border border-gray-200 bg-white shadow-sm overflow-hidden">
          <button
            onClick={() => {
              const container = map.getContainer();
              if (document.fullscreenElement) {
                void document.exitFullscreen();
              } else {
                void container.requestFullscreen();
              }
            }}
            aria-label="Toggle fullscreen"
            type="button"
            className="flex items-center justify-center w-8 h-8 hover:bg-gray-100 transition-colors"
          >
            <Maximize className="w-4 h-4" />
          </button>
        </div>
      )}
    </div>
  );
}

function MapRoute({ coordinates, color = "#4f46e5", width = 4, opacity = 0.8, dashArray }: MapRouteProps) {
  const map = useLeafletMap();
  const latLngCoordinates = coordinates.map(([lng, lat]) => [lat, lng] as [number, number]);
  const hasEnoughPoints = latLngCoordinates.length >= 2;
  const routeKey = latLngCoordinates.map(([lat, lng]) => `${lat.toFixed(6)},${lng.toFixed(6)}`).join("|");

  useEffect(() => {
    if (!hasEnoughPoints) {
      return;
    }

    map.fitBounds(latLngCoordinates, {
      padding: [50, 50],
    });
  }, [map, hasEnoughPoints, routeKey]);

  if (!hasEnoughPoints) {
    return null;
  }

  return (
    <Polyline
      positions={latLngCoordinates}
      pathOptions={{
        color,
        weight: width,
        opacity,
        dashArray: dashArray ? `${dashArray[0]} ${dashArray[1]}` : undefined,
      }}
    />
  );
}

function useMap() {
  return {
    map: useLeafletMap(),
    isLoaded: true,
  };
}

export { Map, MapMarker, MarkerContent, MarkerPopup, MapControls, MapRoute, useMap };
