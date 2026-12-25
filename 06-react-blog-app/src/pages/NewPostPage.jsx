import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const CATEGORIES = ["React", "Web Dev", "UI/UX", "Career", "General"];

function validateForm({ title, author, body }) {
  const errors = {};
  if (title.trim().length < 5) {
    errors.title = "Title must be at least 5 characters.";
  }
  if (author.trim().length < 2) {
    errors.author = "Please enter an author name (at least 2 characters).";
  }
  if (body.trim().length < 20) {
    errors.body = "Content must be at least 20 characters.";
  }
  return errors;
}

function NewPostPage({ onAddPost }) {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    author: "",
    category: "React",
    body: "",
  });
  const [errors, setErrors] = useState({});

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateForm(formData);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    onAddPost({
      title: formData.title.trim(),
      author: formData.author.trim(),
      category: formData.category,
      body: formData.body.trim(),
    });

    navigate("/");
  };

  return (
    <section className="form-wrapper">
      <span className="eyebrow">Publish</span>
      <h1>Create a New Post</h1>
      <p className="subtitle">
        Add an article to the directory. It saves locally and appears at the top of Home.
      </p>

      <form className="post-form" onSubmit={handleSubmit} noValidate>
        <div className="field-group">
          <label htmlFor="title">Post Title</label>
          <input
            id="title"
            name="title"
            type="text"
            value={formData.title}
            onChange={handleChange}
            placeholder="e.g., Understanding React Router Outlet"
            aria-invalid={Boolean(errors.title)}
            aria-describedby={errors.title ? "title-error" : undefined}
          />
          {errors.title && (
            <p id="title-error" className="field-error" role="alert">
              {errors.title}
            </p>
          )}
        </div>

        <div className="field-row">
          <div className="field-group">
            <label htmlFor="author">Author Name</label>
            <input
              id="author"
              name="author"
              type="text"
              value={formData.author}
              onChange={handleChange}
              placeholder="e.g., Leulseged Atlaw"
              aria-invalid={Boolean(errors.author)}
              aria-describedby={errors.author ? "author-error" : undefined}
            />
            {errors.author && (
              <p id="author-error" className="field-error" role="alert">
                {errors.author}
              </p>
            )}
          </div>

          <div className="field-group">
            <label htmlFor="category">Category</label>
            <select
              id="category"
              name="category"
              value={formData.category}
              onChange={handleChange}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="field-group">
          <div className="label-row">
            <label htmlFor="body">Post Content</label>
            <span className="char-count">
              {formData.body.trim().length} / 20 min chars
            </span>
          </div>
          <textarea
            id="body"
            name="body"
            rows="6"
            value={formData.body}
            onChange={handleChange}
            placeholder="Write your article content here..."
            aria-invalid={Boolean(errors.body)}
            aria-describedby={errors.body ? "body-error" : undefined}
          />
          {errors.body && (
            <p id="body-error" className="field-error" role="alert">
              {errors.body}
            </p>
          )}
        </div>

        <div className="form-actions">
          <button type="submit" className="btn-primary">
            Publish Post
          </button>
          <Link to="/" className="btn-secondary">
            Cancel
          </Link>
        </div>
      </form>
    </section>
  );
}

export default NewPostPage;
