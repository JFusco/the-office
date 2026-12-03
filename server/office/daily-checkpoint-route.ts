import type { OfficeProject } from '../../src/shared';

type Project = Pick<OfficeProject, 'provider' | 'id' | 'repository'>;

export function accessibilitySources(project: Project) {
    return project.provider === 'github' && project.id === 'accessibility-standards'
        && project.repository === 'JFusco/accessibility-standards';
}

/** The existing handler that owns a newly scheduled checkpoint for this project. */
export function dailyCheckpointRoute(project: Project) {
    if (project.provider === 'azure') return 'mailbox';
    if (project.id === 'brain') return 'brain';
    if (project.id === 'cms-field-vocabulary') return 'cms';
    if (accessibilitySources(project)) return 'accessibility';
}
