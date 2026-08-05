function ProjectItem({ project, onDeleteProject }) {
  function handleDeleteClick() {
    onDeleteProject(project.id)
  }

  return (
    <div className="flex items-center gap-4 p-4">
      <div className="flex-1">
        <p className="font-semibold text-gray-800">{project.title}</p>
        <p className="text-sm text-gray-500">{project.description}</p>
      </div>

      <button
        onClick={handleDeleteClick}
        className="text-gray-400 hover:text-red-600"
      >
        Remove
      </button>
    </div>
  )
}

export default ProjectItem
