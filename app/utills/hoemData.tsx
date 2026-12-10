import {
  House,
  Warehouse,
  Box,
  Sofa,
  PencilRuler,
  Leaf,
} from "lucide-react";
import { servicesData as serviceData } from "@/app/utills/templateData";

const serviceIcons = [House, Warehouse, Box, Sofa, PencilRuler, Leaf];

const services = serviceData.items.map((item: any, index: any) => ({
  ...item,
  icon: serviceIcons[index % serviceIcons.length],
}));

export { services };
