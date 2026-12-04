import type { SchemaTypeDefinition } from "sanity";
import {
  certificateType,
  contactMessageType,
  educationType,
  experienceType,
  skillType,
} from "./career";
import { profileType } from "./profile";
import { projectType } from "./project";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    profileType,
    projectType,
    skillType,
    experienceType,
    educationType,
    certificateType,
    contactMessageType,
  ],
};
