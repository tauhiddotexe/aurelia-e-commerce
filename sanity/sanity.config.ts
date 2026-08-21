import {defineConfig} from 'sanity';
import {structureTool} from 'sanity/structure';
import {visionTool} from '@sanity/vision';

const projectId = process.env.SANITY_STUDIO_PROJECT_ID || '';
const dataset = process.env.SANITY_STUDIO_DATASET || 'production';

export default defineConfig({
  name: 'aurelia-atelier',
  title: 'Aurelia Atelier',
  projectId,
  dataset,
  plugins: [structureTool(), visionTool()],
  schema: {
    types: [],
  },
});
