import { Injectable } from '@angular/core'; // Tells Angular this class can be injected as a dependency

// This TooltipService provides methods to calculate tooltip positions 
// based on mouse events and the bounding box of the viewport.
// It can be used to position tooltips relative to mouse clicks or specific elements
// This service can be injected into components or other services via the constructor
// CODE CLEANUP: REPLACE INLINE POSITIONING LOGIC WITH THIS SERVICE

export interface TooltipPosition {
  x: number;
  y: number;
}

@Injectable({
  providedIn: 'root'
})
export class TooltipService {
  
  // This calculatePosition() method calculates the tooltip's position based on mouse event coordinates
  // It also identifies the viewport size and offsets positioning to ensure the tooltup doesn't go offscreen
  // The tooltip width and height can be adjusted as needed
  calculatePosition(
    mouseEvent: MouseEvent,
    tooltipWidth: number = 250,
    tooltipHeight: number = 100
  ): TooltipPosition {
    // Get the viewport dimensions
    const viewportWidth = window.innerWidth;
    const viewportHeight = window.innerHeight;
    // Calculate the tooltip position with offsets
    const offsetX = 50;
    const offsetY = 50;
    // Adjust the position based on mouse event coordinates
    let x = mouseEvent.clientX + offsetX;
    let y = mouseEvent.clientY - offsetY;
    
    // Bounding box boundary checks
    // If the tooltip goes off the right edge, adjust to the left
    if (x + tooltipWidth > viewportWidth) { 
      x = mouseEvent.clientX - tooltipWidth - offsetX;
    }
    // If the tooltip goes off the right edge, adjust to the left
    if (y + tooltipHeight > viewportHeight) {
      y = mouseEvent.clientY - tooltipHeight - offsetY;
    }
    // If the tooltip goes off the bottom edge, adjust to the top
    if (y < 0) {
      y = mouseEvent.clientY + offsetY;
    }
    
    return { x, y };
  }
  
  // This method calculates the tooltip position based on a specific element's bounding box
  calculatePositionFromElement(element: HTMLElement): TooltipPosition {
    // Get the bounding box of the element
    const bbox = element.getBoundingClientRect();
    // Calculate the position based on the bounding box
    return { x: bbox.right + 20, y: bbox.top };
  }
}