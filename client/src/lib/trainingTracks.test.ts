import { describe, expect, it } from "vitest";
import { trainingTracks } from "./trainingTracks";

describe("AI learning tracks", () => {
  it("presents beginner, intermediate, and advanced levels in progression order", () => {
    expect(trainingTracks.map((track) => track.level)).toEqual([
      "Beginner",
      "Intermediate",
      "Advanced",
    ]);
    expect(trainingTracks.map((track) => track.number)).toEqual(["01", "02", "03"]);
  });

  it("provides an audience, learning topics, and a next step for every level", () => {
    for (const track of trainingTracks) {
      expect(track.audience.length).toBeGreaterThan(30);
      expect(track.summary.length).toBeGreaterThan(30);
      expect(track.topics).toHaveLength(3);
      expect(track.cta.length).toBeGreaterThan(5);
      expect(track.href).toBeTruthy();
    }
  });

  it("distinguishes planned pathways from the currently available advanced guide", () => {
    expect(trainingTracks[0].status).toBe("Pathway outline");
    expect(trainingTracks[0].href).toBe("/#contact");
    expect(trainingTracks[1].status).toBe("Pathway outline");
    expect(trainingTracks[1].href).toBe("/#contact");
    expect(trainingTracks[2]).toMatchObject({
      status: "Current guide available",
      href: "#agentic-training",
      cta: "View the architecture guide",
    });
  });
});
