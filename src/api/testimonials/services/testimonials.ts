/**
 * testimonials service
 */

import { factories } from '@strapi/strapi';

// @ts-ignore – content type string is fine in runtime
export default factories.createCoreService('api::testimonials.testimonials');

