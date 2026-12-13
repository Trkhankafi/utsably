import { z } from 'zod';

/**
 * UTSABLY invitation document — the single source of truth rendered by the
 * editor, previews, published invitations and (later) PNG/PDF export.
 *
 * Coordinates are in canvas units (default canvas 600 × 840, a 5:7 card).
 * Colours are restricted to hex values so user documents can never inject CSS.
 */

export const CANVAS_WIDTH = 600;
export const CANVAS_HEIGHT = 840;

export const hexColor = z.string().regex(/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6}|[0-9a-fA-F]{8})$/, 'অবৈধ রং');

export const animationSchema = z.enum(['none', 'bloom', 'sway', 'float', 'shimmer', 'fade-up', 'draw', 'swing']);
export type ElementAnimation = z.infer<typeof animationSchema>;

export const eventFieldSchema = z.enum([
  'eventLabel', 'brideName', 'groomName', 'brideFamily', 'groomFamily', 'invitationText',
  'eventDate', 'eventTime', 'venueName', 'venueAddress', 'closingLine', 'monogram',
]);
export type EventField = z.infer<typeof eventFieldSchema>;

export const eventDataSchema = z.object({
  eventLabel: z.string().max(80),
  brideName: z.string().max(60),
  groomName: z.string().max(60),
  brideFamily: z.string().max(160),
  groomFamily: z.string().max(160),
  invitationText: z.string().max(400),
  /** Calendar date YYYY-MM-DD (local event date, no timezone). */
  eventDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  /** 24-hour HH:mm in Asia/Dhaka. */
  eventTime: z.string().regex(/^\d{2}:\d{2}$/),
  timeFormat: z.enum(['12h', '24h']).default('12h'),
  venueName: z.string().max(120),
  venueAddress: z.string().max(200),
  closingLine: z.string().max(120),
  monogram: z.string().max(8),
});
export type EventData = z.infer<typeof eventDataSchema>;

export const fontRoleSchema = z.enum(['display', 'serif', 'sans', 'script']);
export type FontRole = z.infer<typeof fontRoleSchema>;

const baseElement = {
  id: z.string().min(1).max(64),
  name: z.string().max(60).optional(),
  x: z.number(),
  y: z.number(),
  w: z.number().positive(),
  h: z.number().positive(),
  rotation: z.number().min(-360).max(360).default(0),
  opacity: z.number().min(0).max(1).default(1),
  locked: z.boolean().default(false),
  hidden: z.boolean().default(false),
  animation: animationSchema.default('none'),
  /** Animation delay in seconds after the card is revealed. */
  delay: z.number().min(0).max(10).default(0),
};

export const textElementSchema = z.object({
  ...baseElement,
  type: z.literal('text'),
  /** Static content; ignored when `field` is set. */
  content: z.string().max(600).default(''),
  field: eventFieldSchema.optional(),
  font: fontRoleSchema.default('serif'),
  size: z.number().min(6).max(160),
  weight: z.number().int().min(300).max(800).default(400),
  color: hexColor,
  align: z.enum(['left', 'center', 'right']).default('center'),
  lineHeight: z.number().min(0.8).max(3).default(1.5),
  letterSpacing: z.number().min(-0.1).max(1).default(0),
});

export const decorationAssetSchema = z.enum([
  'lily', 'lily-bouquet', 'rajanigandha', 'beli', 'marigold', 'marigold-garland', 'rose', 'rose-cluster', 'shiuli',
  'leaf-branch', 'lavender-sprig', 'border-ornate', 'border-fine', 'border-heritage', 'border-botanical-arch',
  'corner-flourish', 'divider', 'monogram-wreath', 'wax-seal', 'tassel', 'ribbon-band', 'satin-bow', 'petal-scatter',
]);
export type DecorationAsset = z.infer<typeof decorationAssetSchema>;

export const decorationElementSchema = z.object({
  ...baseElement,
  type: z.literal('decoration'),
  asset: decorationAssetSchema,
  primary: hexColor.optional(),
  secondary: hexColor.optional(),
  accent: hexColor.optional(),
  flipX: z.boolean().default(false),
});

export const shapeElementSchema = z.object({
  ...baseElement,
  type: z.literal('shape'),
  shape: z.enum(['rect', 'ellipse', 'arch', 'line', 'pocket']),
  fill: hexColor.optional(),
  stroke: hexColor.optional(),
  strokeWidth: z.number().min(0).max(20).default(0),
  radius: z.number().min(0).max(300).default(0),
});

export const invitationElementSchema = z.discriminatedUnion('type', [
  textElementSchema, decorationElementSchema, shapeElementSchema,
]);
export type InvitationElement = z.infer<typeof invitationElementSchema>;
export type TextElement = z.infer<typeof textElementSchema>;
export type DecorationElement = z.infer<typeof decorationElementSchema>;
export type ShapeElement = z.infer<typeof shapeElementSchema>;

export const backgroundSchema = z.discriminatedUnion('type', [
  z.object({ type: z.literal('solid'), color: hexColor }),
  z.object({ type: z.literal('gradient'), from: hexColor, to: hexColor, angle: z.number().min(0).max(360).default(180) }),
]);

export const invitationDocumentSchema = z.object({
  schemaVersion: z.literal(1),
  canvas: z.object({
    width: z.number().int().positive().default(CANVAS_WIDTH),
    height: z.number().int().positive().default(CANVAS_HEIGHT),
    background: backgroundSchema,
    texture: z.enum(['none', 'linen', 'grain']).default('none'),
  }),
  data: eventDataSchema,
  animationsEnabled: z.boolean().default(true),
  elements: z.array(invitationElementSchema).max(200),
});
export type InvitationDocument = z.infer<typeof invitationDocumentSchema>;
/** Input type (defaults optional) used when authoring templates. */
export type InvitationDocumentInput = z.input<typeof invitationDocumentSchema>;

export function parseInvitationDocument(input: unknown): InvitationDocument {
  return invitationDocumentSchema.parse(input);
}
