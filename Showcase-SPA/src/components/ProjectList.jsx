import ProjectItem from './ProjectItem.jsx'

function ProjectList({ projects, onDeleteProject }) {
  return (
    <div>
      {/*If statement for no projects*/}
      {projects.length === 0 ? (
        <p className="text-center italic text-gray-500">No projects found.</p>
      ) : (
        <div className="divide-y divide-purple-100 overflow-hidden rounded-2xl bg-white shadow-sm">
          {projects.map((project) => (
            <ProjectItem key={project.id} project={project} onDeleteProject={onDeleteProject} />
          ))}
        </div>
      )}
    </div>
  )
}

export default ProjectList
