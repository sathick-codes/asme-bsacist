/** Planned competitions from the ASME_BSACIST-2026 sheet -> "FUTURE EVENTS". Dates are not fixed yet. */
export interface PlannedEvent {
  name: string;
  aoi: string;
  stream: string;
  rounds: string[];
}

export const plannedEvents: PlannedEvent[] = [
  { name: 'Bottle Rocketry', aoi: 'Aerospace', stream: 'Fluid Mechanics', rounds: ['Inclined launch: maximum horizontal distance', 'Vertical launch: hang time and recovery stability'] },
  { name: 'Glidovia', aoi: 'Aerospace', stream: 'Mechanics & Design', rounds: ['Design and CFD simulation, submitted before the deadline', 'Motorless flight trial scored on flight time'] },
  { name: 'BridgeIt', aoi: 'Design Engineering', stream: 'Solid Mechanics & Structures', rounds: ['On-the-spot bridge fabrication from supplied materials', 'Destructive test scored on strength-to-weight ratio'] },
  { name: 'Micro-Mouse', aoi: 'Robotics', stream: 'Mechatronics', rounds: ['Autonomous exploration and mapping of an unknown maze', 'Timed speed run along the shortest path'] },
  { name: 'ASME Quiz', aoi: 'Materials', stream: 'Materials Science', rounds: ['Standards quiz across five ASME code modules', 'Moderated technical debate'] },
  { name: 'Thermal Wars', aoi: 'Heat Transfer', stream: 'Thermal Engineering', rounds: ['Thermo Blitz: rapid-fire thermodynamics', 'Heat-transfer problem sprint', 'Build an insulated container that holds hot water for 60 minutes'] },
  { name: 'ASME DesignX', aoi: 'Design Engineering', stream: 'Machine Design', rounds: ['Design and calculation for a transmission problem', 'Full 3D CAD model and assembly', 'Kinematic motion study'] },
  { name: 'Line Follower', aoi: 'Robotics', stream: 'Mechatronics', rounds: ['Timed navigation of a black-line track', 'Obstacles, intersections, line breaks and a speed run'] },
];
