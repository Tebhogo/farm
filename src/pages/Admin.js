import React, { useState, useEffect } from "react";
import { useContent } from "../context/ContentContext";
import { getUsers, addUser, removeUser, checkLogin, setCurrentUser, getCurrentUser, canManageUsers, setUserRole, ROLES } from "../utils/users";
import { processImageFile } from "../utils/imageUpload";

const AUTH_KEY = "himmelstor_admin";

function getIsAuth() {
  return sessionStorage.getItem(AUTH_KEY) === "1";
}

function setAuth(value) {
  if (value) sessionStorage.setItem(AUTH_KEY, "1");
  else sessionStorage.removeItem(AUTH_KEY);
}

export default function Admin() {
  const { content, setSection, resetSection } = useContent();
  const [isAuth, setIsAuth] = useState(getIsAuth);
  const [tab, setTab] = useState("home");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loginError, setLoginError] = useState("");
  const [users, setUsers] = useState(getUsers);
  const [newUsername, setNewUsername] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [newRole, setNewRole] = useState("editor");
  const [userMessage, setUserMessage] = useState({ type: "", text: "" });

  useEffect(() => {
    setIsAuth(getIsAuth());
  }, []);

  useEffect(() => {
    if (tab === "users" && !canManageUsers()) setTab("home");
  }, [tab]);

  const handleLogin = (e) => {
    e.preventDefault();
    setLoginError("");
    const trimmedUser = (username || "").trim().toLowerCase();
    if (checkLogin(username, password)) {
      setAuth(true);
      setCurrentUser(trimmedUser);
      setIsAuth(true);
    } else {
      setLoginError("Invalid username or password.");
    }
  };

  const handleLogout = () => {
    setAuth(false);
    setCurrentUser(null);
    setIsAuth(false);
  };

  const allTabs = ["home", "about", "products", "services", "agroTourism", "gallery", "sustainability", "blog", "contact", "enquiries", "footer", "navbar", "users"];
  const tabs = canManageUsers() ? allTabs : allTabs.filter((t) => t !== "users");
  const currentUser = getCurrentUser();

  if (!isAuth) {
    return (
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-5">
            <div className="card shadow">
              <div className="card-body p-4">
                <h2 className="text-success mb-4">Admin Login</h2>
                <form onSubmit={handleLogin}>
                  <div className="mb-3">
                    <label className="form-label">Username</label>
                    <input type="text" className="form-control" value={username} onChange={(e) => setUsername(e.target.value)} required autoComplete="username" />
                  </div>
                  <div className="mb-3">
                    <label className="form-label">Password</label>
                    <input type="password" className="form-control" value={password} onChange={(e) => setPassword(e.target.value)} required autoComplete="current-password" />
                  </div>
                  {loginError && <div className="alert alert-danger py-2">{loginError}</div>}
                  <button type="submit" className="btn btn-success w-100">Log In</button>
                </form>
                <p className="text-muted small mt-3 mb-0">Default login: admin / admin123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <div className="d-flex justify-content-between align-items-center mb-4">
        <div>
          <h1 className="text-success mb-0">Admin Dashboard</h1>
          {currentUser && <span className="text-muted small">Logged in as {currentUser.username} ({ROLES[currentUser.role] || currentUser.role})</span>}
        </div>
        <button type="button" className="btn btn-outline-secondary" onClick={handleLogout}>Log Out</button>
      </div>
      <ul className="nav nav-tabs flex-wrap mb-4">
        {tabs.map((t) => (
          <li key={t} className="nav-item">
            <button type="button" className={`nav-link ${tab === t ? "active" : ""}`} onClick={() => { setTab(t); if (t === "users") setUsers(getUsers()); }}>
              {t === "agroTourism" ? "Agro-Tourism" : t === "users" ? "Users" : t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          </li>
        ))}
      </ul>

      {tab === "home" && (
        <div className="card card-body">
          <h5>Home</h5>

          <h6 className="text-success mt-3">Slideshow (home page)</h6>
          <p className="text-muted small">Add image URL or upload from your device. Order: top = first slide.</p>
          {(content.home.slideshow || []).map((slide, idx) => (
            <div key={idx} className="border rounded p-3 mb-3 bg-light">
              <div className="d-flex justify-content-between align-items-center mb-2">
                <strong>Slide {idx + 1}</strong>
                <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => {
                  const slideshow = (content.home.slideshow || []).filter((_, i) => i !== idx);
                  setSection("home", { slideshow });
                }}>Remove</button>
              </div>
              <div className="mb-2">
                <label className="form-label small">Image URL</label>
                <input className="form-control form-control-sm" placeholder="https://..." value={slide.src || ""} onChange={(e) => {
                  const slideshow = [...(content.home.slideshow || [])];
                  slideshow[idx] = { ...slideshow[idx], src: e.target.value };
                  setSection("home", { slideshow });
                }} />
              </div>
              <div className="mb-2">
                <label className="form-label small">Or upload image</label>
                <input type="file" className="form-control form-control-sm" accept="image/*" onChange={(e) => {
                  const file = e.target.files && e.target.files[0];
                  if (!file) return;
                  processImageFile(file).then((dataUrl) => {
                    const slideshow = [...(content.home.slideshow || [])];
                    slideshow[idx] = { ...slideshow[idx], src: dataUrl };
                    setSection("home", { slideshow });
                  }).catch((err) => alert(err.message || "Upload failed."));
                  e.target.value = "";
                }} />
              </div>
              <div className="mb-0">
                <label className="form-label small">Caption (optional)</label>
                <input className="form-control form-control-sm" placeholder="Slide caption" value={slide.caption || ""} onChange={(e) => {
                  const slideshow = [...(content.home.slideshow || [])];
                  slideshow[idx] = { ...slideshow[idx], caption: e.target.value };
                  setSection("home", { slideshow });
                }} />
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-outline-success btn-sm mb-3" onClick={() => setSection("home", { slideshow: [...(content.home.slideshow || []), { src: "", caption: "" }] })}>+ Add slide</button>

          <hr />
          <div className="mb-3">
            <label className="form-label">Hero title</label>
            <input className="form-control" value={content.home.heroTitle} onChange={(e) => setSection("home", { heroTitle: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Hero text</label>
            <textarea className="form-control" rows={3} value={content.home.heroSubtext} onChange={(e) => setSection("home", { heroSubtext: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Hero image URL</label>
            <input className="form-control" value={content.home.heroImage} onChange={(e) => setSection("home", { heroImage: e.target.value })} />
          </div>
          <div className="row">
            <div className="col-md-4 mb-3">
              <label className="form-label">Card 1 title</label>
              <input className="form-control" value={content.home.card1Title} onChange={(e) => setSection("home", { card1Title: e.target.value })} />
              <label className="form-label mt-1">Card 1 text</label>
              <input className="form-control" value={content.home.card1Text} onChange={(e) => setSection("home", { card1Text: e.target.value })} />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Card 2 title</label>
              <input className="form-control" value={content.home.card2Title} onChange={(e) => setSection("home", { card2Title: e.target.value })} />
              <label className="form-label mt-1">Card 2 text</label>
              <input className="form-control" value={content.home.card2Text} onChange={(e) => setSection("home", { card2Text: e.target.value })} />
            </div>
            <div className="col-md-4 mb-3">
              <label className="form-label">Card 3 title</label>
              <input className="form-control" value={content.home.card3Title} onChange={(e) => setSection("home", { card3Title: e.target.value })} />
              <label className="form-label mt-1">Card 3 text</label>
              <input className="form-control" value={content.home.card3Text} onChange={(e) => setSection("home", { card3Text: e.target.value })} />
            </div>
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("home")}>Reset to default</button>
        </div>
      )}

      {tab === "about" && (
        <div className="card card-body">
          <h5>About</h5>
          {["title", "intro", "vision", "mission", "philosophy", "founder", "certifications"].map((key) => (
            <div key={key} className="mb-3">
              <label className="form-label">{key}</label>
              {key === "intro" || key === "vision" || key === "mission" || key === "philosophy" || key === "founder" || key === "certifications" ? (
                <textarea className="form-control" rows={2} value={content.about[key] || ""} onChange={(e) => setSection("about", { [key]: e.target.value })} />
              ) : (
                <input className="form-control" value={content.about[key] || ""} onChange={(e) => setSection("about", { [key]: e.target.value })} />
              )}
            </div>
          ))}
          <div className="mb-3">
            <label className="form-label">Core values (one per line)</label>
            <textarea className="form-control" rows={4} value={(content.about.values || []).join("\n")} onChange={(e) => setSection("about", { values: e.target.value.split("\n").filter(Boolean) })} />
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("about")}>Reset to default</button>
        </div>
      )}

      {tab === "products" && (
        <div className="card card-body">
          <h5>Products</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.products.title} onChange={(e) => setSection("products", { title: e.target.value })} />
          </div>
          {(content.products.items || []).map((item, idx) => (
            <div key={idx} className="border rounded p-3 mb-3">
              <h6>Product {idx + 1}</h6>
              {["name", "image", "description", "availability", "methods"].map((field) => (
                <div key={field} className="mb-2">
                  <label className="form-label small">{field}</label>
                  <input className="form-control form-control-sm" value={item[field] || ""} onChange={(e) => {
                    const items = [...(content.products.items || [])];
                    items[idx] = { ...items[idx], [field]: e.target.value };
                    setSection("products", { items });
                  }} />
                </div>
              ))}
            </div>
          ))}
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("products")}>Reset to default</button>
        </div>
      )}

      {tab === "services" && (
        <div className="card card-body">
          <h5>Services</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.services.title} onChange={(e) => setSection("services", { title: e.target.value })} />
          </div>
          {(content.services.items || []).map((item, idx) => (
            <div key={idx} className="border rounded p-3 mb-3">
              <h6>Service {idx + 1}</h6>
              {["name", "description", "icon"].map((field) => (
                <div key={field} className="mb-2">
                  <label className="form-label small">{field}</label>
                  <input className="form-control form-control-sm" value={item[field] || ""} onChange={(e) => {
                    const items = [...(content.services.items || [])];
                    items[idx] = { ...items[idx], [field]: e.target.value };
                    setSection("services", { items });
                  }} />
                </div>
              ))}
            </div>
          ))}
          <div className="mb-3">
            <label className="form-label">Advisory areas (comma-separated)</label>
            <input className="form-control" value={(content.services.advisoryAreas || []).join(", ")} onChange={(e) => setSection("services", { advisoryAreas: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Target audience (comma-separated)</label>
            <input className="form-control" value={(content.services.targetAudience || []).join(", ")} onChange={(e) => setSection("services", { targetAudience: e.target.value.split(",").map((s) => s.trim()).filter(Boolean) })} />
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("services")}>Reset to default</button>
        </div>
      )}

      {tab === "agroTourism" && (
        <div className="card card-body">
          <h5>Agro-Tourism</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.agroTourism.title} onChange={(e) => setSection("agroTourism", { title: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Book box title</label>
            <input className="form-control" value={content.agroTourism.bookTitle} onChange={(e) => setSection("agroTourism", { bookTitle: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Book box text</label>
            <textarea className="form-control" rows={2} value={content.agroTourism.bookText} onChange={(e) => setSection("agroTourism", { bookText: e.target.value })} />
          </div>
          {(content.agroTourism.activities || []).map((act, idx) => (
            <div key={idx} className="border rounded p-3 mb-3">
              <h6>Activity {idx + 1}</h6>
              {["name", "description", "image"].map((field) => (
                <div key={field} className="mb-2">
                  <label className="form-label small">{field}</label>
                  <input className="form-control form-control-sm" value={act[field] || ""} onChange={(e) => {
                    const activities = [...(content.agroTourism.activities || [])];
                    activities[idx] = { ...activities[idx], [field]: e.target.value };
                    setSection("agroTourism", { activities });
                  }} />
                </div>
              ))}
            </div>
          ))}
          <h6 className="mt-3">Gallery images (Agro-Tourism page)</h6>
          {(content.agroTourism.galleryImages || []).map((img, idx) => (
            <div key={idx} className="mb-2">
              <label className="form-label small">Image URL / Alt</label>
              <div className="input-group input-group-sm">
                <input className="form-control" placeholder="URL" value={img.src || ""} onChange={(e) => {
                  const galleryImages = [...(content.agroTourism.galleryImages || [])];
                  galleryImages[idx] = { ...galleryImages[idx], src: e.target.value };
                  setSection("agroTourism", { galleryImages });
                }} />
                <input className="form-control" placeholder="Alt" value={img.alt || ""} onChange={(e) => {
                  const galleryImages = [...(content.agroTourism.galleryImages || [])];
                  galleryImages[idx] = { ...galleryImages[idx], alt: e.target.value };
                  setSection("agroTourism", { galleryImages });
                }} />
              </div>
            </div>
          ))}
          <button type="button" className="btn btn-outline-secondary btn-sm mt-2" onClick={() => resetSection("agroTourism")}>Reset to default</button>
        </div>
      )}

      {tab === "gallery" && (
        <div className="card card-body">
          <h5>Gallery</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.gallery.title} onChange={(e) => setSection("gallery", { title: e.target.value })} />
          </div>
          {(content.gallery.images || []).map((img, idx) => (
            <div key={idx} className="border rounded p-3 mb-3">
              <label className="form-label small">Image URL</label>
              <input className="form-control mb-2" value={img.src || ""} onChange={(e) => {
                const images = [...(content.gallery.images || [])];
                images[idx] = { ...images[idx], src: e.target.value };
                setSection("gallery", { images });
              }} />
              <label className="form-label small">Caption</label>
              <input className="form-control" value={img.caption || ""} onChange={(e) => {
                const images = [...(content.gallery.images || [])];
                images[idx] = { ...images[idx], caption: e.target.value };
                setSection("gallery", { images });
              }} />
            </div>
          ))}
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("gallery")}>Reset to default</button>
        </div>
      )}

      {tab === "sustainability" && (
        <div className="card card-body">
          <h5>Sustainability</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.sustainability.title} onChange={(e) => setSection("sustainability", { title: e.target.value })} />
          </div>
          {(content.sustainability.items || []).map((item, idx) => (
            <div key={idx} className="border rounded p-3 mb-3">
              <label className="form-label small">Title</label>
              <input className="form-control mb-2" value={item.title || ""} onChange={(e) => {
                const items = [...(content.sustainability.items || [])];
                items[idx] = { ...items[idx], title: e.target.value };
                setSection("sustainability", { items });
              }} />
              <label className="form-label small">Text</label>
              <input className="form-control" value={item.text || ""} onChange={(e) => {
                const items = [...(content.sustainability.items || [])];
                items[idx] = { ...items[idx], text: e.target.value };
                setSection("sustainability", { items });
              }} />
            </div>
          ))}
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("sustainability")}>Reset to default</button>
        </div>
      )}

      {tab === "blog" && (
        <div className="card card-body">
          <h5>Blog</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.blog.title} onChange={(e) => setSection("blog", { title: e.target.value })} />
          </div>
          {(content.blog.posts || []).map((post, idx) => (
            <div key={idx} className="border rounded p-3 mb-3">
              <h6>Post {idx + 1}</h6>
              {["title", "excerpt", "date", "link"].map((field) => (
                <div key={field} className="mb-2">
                  <label className="form-label small">{field}</label>
                  <input className="form-control form-control-sm" value={post[field] || ""} onChange={(e) => {
                    const posts = [...(content.blog.posts || [])];
                    posts[idx] = { ...posts[idx], [field]: e.target.value };
                    setSection("blog", { posts });
                  }} />
                </div>
              ))}
            </div>
          ))}
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("blog")}>Reset to default</button>
        </div>
      )}

      {tab === "contact" && (
        <div className="card card-body">
          <h5>Contact</h5>
          {["title", "phone", "email", "businessHours"].map((key) => (
            <div key={key} className="mb-3">
              <label className="form-label">{key}</label>
              <input className="form-control" value={content.contact[key] || ""} onChange={(e) => setSection("contact", { [key]: e.target.value })} />
            </div>
          ))}
          <div className="mb-3">
            <label className="form-label">Map embed URL</label>
            <input className="form-control" value={content.contact.mapEmbed || ""} onChange={(e) => setSection("contact", { mapEmbed: e.target.value })} />
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("contact")}>Reset to default</button>
        </div>
      )}

      {tab === "enquiries" && (
        <div className="card card-body">
          <h5>Enquiries</h5>
          <div className="mb-3">
            <label className="form-label">Section title</label>
            <input className="form-control" value={content.enquiries.title} onChange={(e) => setSection("enquiries", { title: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Response note</label>
            <textarea className="form-control" rows={2} value={content.enquiries.responseNote} onChange={(e) => setSection("enquiries", { responseNote: e.target.value })} />
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("enquiries")}>Reset to default</button>
        </div>
      )}

      {tab === "footer" && (
        <div className="card card-body">
          <h5>Footer</h5>
          {["title", "tagline", "phone", "email", "companyReg"].map((key) => (
            <div key={key} className="mb-3">
              <label className="form-label">{key}</label>
              {key === "tagline" ? (
                <textarea className="form-control" rows={2} value={content.footer[key] || ""} onChange={(e) => setSection("footer", { [key]: e.target.value })} />
              ) : (
                <input className="form-control" value={content.footer[key] || ""} onChange={(e) => setSection("footer", { [key]: e.target.value })} />
              )}
            </div>
          ))}
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("footer")}>Reset to default</button>
        </div>
      )}

      {tab === "navbar" && (
        <div className="card card-body">
          <h5>Navbar brand</h5>
          <div className="mb-3">
            <label className="form-label">Brand name</label>
            <input className="form-control" value={content.navbar.brandName} onChange={(e) => setSection("navbar", { brandName: e.target.value })} />
          </div>
          <div className="mb-3">
            <label className="form-label">Brand highlight (e.g. Farm)</label>
            <input className="form-control" value={content.navbar.brandHighlight} onChange={(e) => setSection("navbar", { brandHighlight: e.target.value })} />
          </div>
          <button type="button" className="btn btn-outline-secondary btn-sm" onClick={() => resetSection("navbar")}>Reset to default</button>
        </div>
      )}

      {tab === "users" && canManageUsers() && (
        <div className="card card-body">
          <h5>Admin Users & Rights</h5>
          <p className="text-muted small">Add users and set rights. <strong>Admin</strong> can edit all content and manage users. <strong>Editor</strong> can only edit site content (no Users tab).</p>
          {userMessage.text && (
            <div className={`alert py-2 ${userMessage.type === "error" ? "alert-danger" : "alert-success"}`}>
              {userMessage.text}
            </div>
          )}
          <div className="row mb-4">
            <div className="col-md-6">
              <h6 className="text-success">Add user</h6>
              <div className="mb-2">
                <label className="form-label small">Username</label>
                <input type="text" className="form-control" value={newUsername} onChange={(e) => { setNewUsername(e.target.value); setUserMessage({ type: "", text: "" }); }} placeholder="Username" />
              </div>
              <div className="mb-2">
                <label className="form-label small">Password</label>
                <input type="password" className="form-control" value={newPassword} onChange={(e) => { setNewPassword(e.target.value); setUserMessage({ type: "", text: "" }); }} placeholder="Password" />
              </div>
              <div className="mb-2">
                <label className="form-label small">Rights</label>
                <select className="form-select" value={newRole} onChange={(e) => setNewRole(e.target.value)}>
                  <option value="editor">{ROLES.editor}</option>
                  <option value="admin">{ROLES.admin}</option>
                </select>
              </div>
              <button type="button" className="btn btn-success" onClick={() => {
                setUserMessage({ type: "", text: "" });
                const result = addUser(newUsername, newPassword, newRole);
                if (result.ok) {
                  setUserMessage({ type: "success", text: "User added. They can now log in with " + (newRole === "admin" ? "full" : "editor") + " rights." });
                  setNewUsername("");
                  setNewPassword("");
                  setNewRole("editor");
                  setUsers(getUsers());
                } else {
                  setUserMessage({ type: "error", text: result.error });
                }
              }}>Add user</button>
            </div>
          </div>
          <h6 className="text-success">Current users & rights</h6>
          <ul className="list-group">
            {users.map((u) => (
              <li key={u.username} className="list-group-item d-flex justify-content-between align-items-center flex-wrap gap-2">
                <span>{u.username}</span>
                <div className="d-flex align-items-center gap-2">
                  <label className="mb-0 small text-muted">Rights:</label>
                  <select className="form-select form-select-sm w-auto" value={u.role || "editor"} onChange={(e) => {
                    setUserMessage({ type: "", text: "" });
                    const result = setUserRole(u.username, e.target.value);
                    if (result.ok) {
                      setUserMessage({ type: "success", text: "Rights updated." });
                      setUsers(getUsers());
                    } else {
                      setUserMessage({ type: "error", text: result.error });
                    }
                  }}>
                    <option value="editor">{ROLES.editor}</option>
                    <option value="admin">{ROLES.admin}</option>
                  </select>
                  <button type="button" className="btn btn-outline-danger btn-sm" onClick={() => {
                    setUserMessage({ type: "", text: "" });
                    const result = removeUser(u.username);
                    if (result.ok) {
                      setUserMessage({ type: "success", text: "User removed." });
                      setUsers(getUsers());
                    } else {
                      setUserMessage({ type: "error", text: result.error });
                    }
                  }} disabled={users.length <= 1}>Remove</button>
                </div>
              </li>
            ))}
          </ul>
          {users.length <= 1 && <p className="text-muted small mt-2 mb-0">At least one user is required. You cannot remove the last user.</p>}
        </div>
      )}
    </div>
  );
}
