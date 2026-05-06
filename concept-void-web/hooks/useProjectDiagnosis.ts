"use client";

import { useMemo } from "react";
import { mockConcepts, mockDiagnosis, mockProject, mockVoids } from "@/lib/mock-data";

export function useProjectDiagnosis(projectId: string) {
  return useMemo(
    () => ({
      projectId,
      project: mockProject,
      concepts: mockConcepts,
      diagnosis: mockDiagnosis,
      voids: mockVoids,
    }),
    [projectId],
  );
}

