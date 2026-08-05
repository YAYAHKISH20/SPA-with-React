import { useState } from 'react'

function AddProjectForm({ onAddProject }) {
  // title and description live together in one object this time
  const [formValues, setFormValues] = useState({ title: '', description: '' })

  function handleChange(event) {
    const { name, value } = event.target
    setFormValues({ ...formValues, [name]: value })
  }

  function handleSubmit(event) {
    event.preventDefault() // stop the page from reloading

    if (formValues.title.trim() === '') {
      return // skip empty titles
    }

    onAddProject(formValues.title, formValues.description)
    setFormValues({ title: '', description: '' }) // clear the form
  }

  return (
    <form
      className="rounded-2xl bg-white p-6 shadow-sm"
      onSubmit={handleSubmit}
    >
      <h2 className="mb-4 text-lg font-semibold">Add Project</h2>

      <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="title">
        Title
      </label>
      <input
        id="title"
        name="title"
        type="text"
        value={formValues.title}
        onChange={handleChange}
        className="mb-4 w-full rounded-lg border border-gray-300 p-2"
      />

      <label className="mb-1 block text-sm font-medium text-gray-700" htmlFor="description">
        Description
      </label>
      <textarea
        id="description"
        name="description"
        rows="3"
        value={formValues.description}
        onChange={handleChange}
        className="mb-5 w-full rounded-lg border border-gray-300 p-2"
      />

      <button
        type="submit"
        className="rounded-full bg-purple-600 px-6 py-2 font-medium text-white hover:bg-purple-700"
      >
        Add
      </button>
    </form>
  )
}

export default AddProjectForm
