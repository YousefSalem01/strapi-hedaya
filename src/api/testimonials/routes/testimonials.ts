/**
 * testimonials router.
 */

import { factories } from '@strapi/strapi';

// @ts-ignore – content type string is fine in runtime
export default factories.createCoreRouter('api::testimonials.testimonials');

