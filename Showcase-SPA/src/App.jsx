import { useState } from 'react'
import AddProjectForm from './components/AddProjectForm.jsx'
import SearchBar from './components/SearchBar.jsx'
import ProjectList from './components/ProjectList.jsx'

function App() {
  const [projects, setProjects] = useState([
    { id: 1, title: 'Project 1', description: 'Description of the project' },
    { id: 2, title: 'Project 2', description: 'Description of the project' },
    { id: 3, title: 'Project 3', description: 'Description of the project' },
  ])

  const [nextId, setNextId] = useState(4) // id the next new project will get
  const [searchTerm, setSearchTerm] = useState('')

  function handleAddProject(title, description) {
    const newProject = { id: nextId, title, description }
    setProjects([...projects, newProject])
    setNextId(nextId + 1)
  }

  function handleDeleteProject(id) {
    const remainingProjects = projects.filter((project) => project.id !== id)
    setProjects(remainingProjects)
  }

  // used below to only keep projects that match the search box
  function projectMatchesSearch(project) {
    return project.title.includes(searchTerm)
  }

  const visibleProjects = projects.filter(projectMatchesSearch)

  return (
    <div className="min-h-screen bg-purple-50">
      <main className="mx-auto max-w-xl px-5 py-10">
        <div className="mb-8 text-center">
          <h1 className="text-3xl font-bold">Project Showcase App</h1>
        </div>

        <div className="mb-5">
          <AddProjectForm onAddProject={handleAddProject} />
        </div>

        <div className="mb-5">
          <SearchBar searchTerm={searchTerm} onSearchChange={setSearchTerm} />
        </div>

        <div className="mb-3 flex items-center justify-between">
          <h2 className="text-lg font-semibold">My Projects</h2>
          <span className="rounded-full bg-purple-200 px-3 py-1 text-sm font-medium text-purple-800">
            {visibleProjects.length}
          </span>
        </div>

        <ProjectList projects={visibleProjects} onDeleteProject={handleDeleteProject} />
      </main>
    </div>
  )
}

export default App
