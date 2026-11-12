import { describe, it, expect } from 'vitest';
import { docsData } from '@/lib/docsData';

describe('Table of Contents Architecture & Scrollspy Precision (DocToc)', () => {
  it('should flatten section blocks into ordered outlines with accurate nesting flags', () => {
    const quickStart = docsData.es.find((s) => s.id === 'quick-start')!;
    expect(quickStart).toBeDefined();

    const outlines = quickStart.content.flatMap((block) => {
      const list = [{ anchorId: block.anchorId, title: block.title, isNested: false }];
      if (block.nestedBlocks) {
        block.nestedBlocks.forEach((nested) => {
          list.push({ anchorId: nested.anchorId, title: nested.title, isNested: true });
        });
      }
      return list;
    });

    expect(outlines.length).toBeGreaterThanOrEqual(quickStart.content.length);
    expect(outlines[0].isNested).toBe(false);
    expect(outlines[0].anchorId).toBe(quickStart.content[0].anchorId);
  });

  it('should correctly mark nestedBlocks with isNested=true for h3 hierarchy', () => {
    // Find a section that contains nestedBlocks
    const sectionWithNested = docsData.es.find((s) =>
      s.content.some((b) => b.nestedBlocks && b.nestedBlocks.length > 0)
    );

    if (sectionWithNested) {
      const outlines = sectionWithNested.content.flatMap((block) => {
        const list = [{ anchorId: block.anchorId, title: block.title, isNested: false }];
        if (block.nestedBlocks) {
          block.nestedBlocks.forEach((nested) => {
            list.push({ anchorId: nested.anchorId, title: nested.title, isNested: true });
          });
        }
        return list;
      });

      const nestedItems = outlines.filter((item) => item.isNested);
      expect(nestedItems.length).toBeGreaterThan(0);
      nestedItems.forEach((item) => {
        expect(item.anchorId).toBeTruthy();
        expect(item.title).toBeTruthy();
      });
    }
  });

  describe('Scrollspy Viewport Activation Line Algorithm', () => {
    const mockItems = [
      { anchorId: 'section-1', title: 'Section 1' },
      { anchorId: 'section-2', title: 'Section 2' },
      { anchorId: 'section-3', title: 'Section 3' },
    ];

    function calculateActiveSection(
      scrollY: number,
      windowHeight: number,
      documentHeight: number,
      targetRectTops: number[]
    ): string {
      // 1. Bottom of page trigger
      if (scrollY + windowHeight >= documentHeight - 60) {
        return mockItems[mockItems.length - 1].anchorId;
      }

      // 2. Viewport-based activation threshold: 36% of vh
      const activationThreshold = windowHeight * 0.36;

      // 3. Top of page trigger
      if (scrollY < 120) {
        return mockItems[0].anchorId;
      }

      let activeId = mockItems[0].anchorId;
      for (let i = 0; i < mockItems.length; i++) {
        if (targetRectTops[i] <= activationThreshold) {
          activeId = mockItems[i].anchorId;
        } else {
          break;
        }
      }

      return activeId;
    }

    it('should activate the first section when near the top of the page', () => {
      const active = calculateActiveSection(0, 1000, 4000, [250, 800, 1500]);
      expect(active).toBe('section-1');
    });

    it('should activate section-2 when its top crosses the 36% viewport threshold', () => {
      // With windowHeight = 1000, threshold is 360px.
      // If section-2 is at top 340px (<= 360px), it must activate
      const active = calculateActiveSection(500, 1000, 4000, [-150, 340, 900]);
      expect(active).toBe('section-2');
    });

    it('should keep previous section active if next section has not yet reached 36% threshold', () => {
      // section-2 is at 450px (> 360px)
      const active = calculateActiveSection(300, 1000, 4000, [50, 450, 1100]);
      expect(active).toBe('section-1');
    });

    it('should immediately activate the last section when reaching the bottom of the page', () => {
      // scrollY (3100) + windowHeight (1000) = 4100 >= documentHeight (4100) - 60
      const active = calculateActiveSection(3100, 1000, 4100, [-2000, -1000, 500]);
      expect(active).toBe('section-3');
    });
  });
});
