// file: routes/geoserverRoutes.js
import express from "express";
import { 
  getWFS, 
  getWMS, 
  getWMSWorkspace,
  listLayers, 
  listWorkspaces,
  listAllLayers 
} from "../controllers/geoserver.controller.js";


const router = express.Router();

// Rutas para workspaces
router.get("/workspaces", listWorkspaces);
router.get("/layers/all", listAllLayers);

// Rutas que necesitan workspace
router.get("/layers/:workspace", listLayers); 
router.get("/wfs/:workspace/:layer", getWFS);
// Workspace-root ANTES de :layer (Leaflet tiles / carrusel multi-layer, sin JWT)
router.get("/wms/:workspace", getWMSWorkspace);
router.get("/wms/:workspace/", getWMSWorkspace);
router.get("/wms/:workspace/:layer", getWMS); 


export default router;