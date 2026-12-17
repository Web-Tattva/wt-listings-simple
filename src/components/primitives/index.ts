/**
 * Layout primitives. Import server UI building blocks from here:
 *   import { Container, Section, Heading, Button } from "@/components/primitives";
 *
 * Client-only primitives (Modal, Drawer, Tabs, Accordion) are NOT re-exported here so
 * server components importing this barrel never pull Radix client bundles onto every page.
 */
export { Container } from "./container";
export { Section } from "./section";
export { Grid } from "./grid";
export { Heading, SectionHeading } from "./heading";
export { Icon, BrandIcon, type IconName, type BrandIconName } from "./icon";
export { Image } from "./image";
export { SmartLink, isExternalHref } from "./smart-link";

export { Button, buttonVariants } from "@/components/ui/button";
export { Badge, badgeVariants } from "@/components/ui/badge";
export {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
