// Admin Experience Manager - Full CRUD for work experience entries
// Create, edit, delete work experience with a clean card-based UI
"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Plus,
  Edit3,
  Trash2,
  Save,
  X,
  AlertCircle,
  RefreshCw,
} from "lucide-react";
import { fetchExperience, createExperience, updateExperience, deleteExperience } from "@/lib/api-client";
import { ExperienceItem } from "@/lib/types";

// Empty template for the creation form
const emptyItem: Omit<ExperienceItem, "id"> = {
  role: "",
  company: "",
  duration: "",
  description: "",
  sort_order: 0,
};

export default function ExperienceManager() {
  const [items, setItems] = useState<ExperienceItem[]>([]);
  const [editing, setEditing] = useState<string | null>(null); // ID of item being edited
  const [creating, setCreating] = useState(false);
  const [form, setForm] = useState(emptyItem);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initial load
  useEffect(() => {
    loadItems();
  }, []);

  const loadItems = async () => {
    try {
      const data = await fetchExperience();
      setItems(data);
    } catch (err) {
      console.error("Error loading experience:", err);
    }
  };

  // Create new item
  const handleCreate = async () => {
    if (!form.role.trim() || !form.company.trim()) return;
    setSaving(true);
    const success = await createExperience(form);
    setSaving(false);
    if (success) {
      setCreating(false);
      setForm(emptyItem);
      loadItems();
    } else {
      setError("Failed to create experience entry");
      setTimeout(() => setError(null), 3000);
    }
  };

  // Update existing item
  const handleUpdate = async (id: string) => {
    if (!form.role.trim() || !form.company.trim()) return;
    setSaving(true);
    const success = await updateExperience(id, form);
    setSaving(false);
    if (success) {
      setEditing(null);
      setForm(emptyItem);
      loadItems();
    } else {
      setError("Failed to update experience entry");
      setTimeout(() => setError(null), 3000);
    }
  };

  // Delete item
  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this experience entry?")) return;
    const success = await deleteExperience(id);
    if (success) {
      loadItems();
    } else {
      setError("Failed to delete experience entry");
      setTimeout(() => setError(null), 3000);
    }
  };

  // Start edit flow
  const startEdit = (item: ExperienceItem) => {
    setEditing(item.id);
    setCreating(false);
    setForm({
      role: item.role,
      company: item.company,
      duration: item.duration,
      description: item.description,
      sort_order: item.sort_order,
    });
  };

  // Cancel edit/create forms
  const cancelForm = () => {
    setEditing(null);
    setCreating(false);
    setForm(emptyItem);
  };

  // Input field styles
  const inputStyle: React.CSSProperties = {
    background: "var(--bg-glass)",
    border: "1px solid var(--border-glass)",
    color: "var(--text-primary)",
    borderRadius: "12px",
    padding: "10px 14px",
    width: "100%",
    fontSize: "14px",
    outline: "none",
    transition: "all 0.3s ease",
  };

  // Renders the form UI for creating or updating
  const renderForm = (onSubmit: () => void, submitLabel: string) => (
    <motion.div
      initial={{ opacity: 0, height: 0 }}
      animate={{ opacity: 1, height: "auto" }}
      exit={{ opacity: 0, height: 0 }}
      className="glass-card p-6 mb-6"
    >
      <div className="grid grid-cols-1 gap-4 mb-4">
        <div>
          <label className="block text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>
            Role / Position *
          </label>
          <input
            type="text"
            value={form.role}
            onChange={(e) => setForm({ ...form, role: e.target.value })}
            placeholder="E.g. Senior Software Engineer"
            style={inputStyle}
          />
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>
            Company / Organization *
          </label>
          <input
            type="text"
            value={form.company}
            onChange={(e) => setForm({ ...form, company: e.target.value })}
            placeholder="E.g. Tech Solutions Inc"
            style={inputStyle}
          />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>
              Duration
            </label>
            <input
              type="text"
              value={form.duration}
              onChange={(e) => setForm({ ...form, duration: e.target.value })}
              placeholder="E.g. 2024 - Present"
              style={inputStyle}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>
              Sort Order
            </label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm({ ...form, sort_order: parseInt(e.target.value) || 0 })}
              style={inputStyle}
            />
          </div>
        </div>
        <div>
          <label className="block text-xs font-semibold mb-1" style={{ color: "var(--text-muted)" }}>
            Description / Responsibilities
          </label>
          <textarea
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
            placeholder="Core responsibilities, achievements, or tech stack highlights..."
            rows={4}
            style={{ ...inputStyle, resize: "vertical" }}
          />
        </div>
      </div>

      {/* Form submit/cancel actions */}
      <div className="flex gap-3">
        <motion.button
          onClick={onSubmit}
          disabled={saving || !form.role.trim() || !form.company.trim()}
          className="btn-accent flex items-center gap-2 text-sm"
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
          style={{ opacity: saving || !form.role.trim() || !form.company.trim() ? 0.7 : 1 }}
        >
          <Save size={16} />
          {saving ? "Saving..." : submitLabel}
        </motion.button>
        <motion.button
          onClick={cancelForm}
          className="px-4 py-2 rounded-xl text-sm cursor-pointer"
          style={{
            background: "var(--bg-glass)",
            color: "var(--text-secondary)",
            border: "1px solid var(--border-glass)",
          }}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <X size={16} />
        </motion.button>
      </div>
    </motion.div>
  );

  return (
    <div className="w-full max-w-7xl mx-auto">
      <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
        {/* Header toolbar */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold gradient-text">Experience</h1>
            <p className="text-sm mt-1" style={{ color: "var(--text-muted)" }}>
              Manage your professional work history timeline
            </p>
          </div>
          <div className="flex gap-2">
            <motion.button
              onClick={loadItems}
              className="p-2 rounded-xl cursor-pointer"
              style={{ background: "var(--bg-glass)", border: "1px solid var(--border-glass)", color: "var(--text-secondary)" }}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
            >
              <RefreshCw size={18} />
            </motion.button>
            {!creating && !editing && (
              <motion.button
                onClick={() => { setCreating(true); setForm(emptyItem); }}
                className="btn-accent flex items-center gap-2 text-sm"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                <Plus size={16} />
                Add Experience
              </motion.button>
            )}
          </div>
        </div>

        {/* Error notification */}
        {error && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex items-center gap-2 p-3 rounded-xl mb-4 text-sm"
            style={{
              background: "rgba(255, 50, 50, 0.1)",
              border: "1px solid rgba(255, 50, 50, 0.3)",
              color: "#ff5555",
            }}
          >
            <AlertCircle size={16} />
            {error}
          </motion.div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Experience Timeline cards list */}
          <div className="lg:col-span-7 space-y-4 max-h-[calc(100vh-200px)] overflow-y-auto pr-2 custom-scrollbar">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.05 }}
              >
                <div 
                  className="glass-card p-5 flex items-center gap-4 transition-all duration-300"
                  style={{
                    borderColor: editing === item.id ? "var(--accent-primary)" : "var(--border-glass)",
                    boxShadow: editing === item.id ? "0 0 20px var(--accent-glow)" : "none"
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-xl flex items-center justify-center text-sm font-bold shrink-0"
                    style={{
                      background: "var(--accent-glow)",
                      color: "var(--accent-primary)",
                    }}
                  >
                    {item.sort_order}
                  </div>

                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold truncate" style={{ color: "var(--text-primary)" }}>
                      {item.role}
                    </h3>
                    <p className="text-xs font-semibold truncate" style={{ color: "var(--theme-primary)" }}>
                      {item.company} ({item.duration})
                    </p>
                    <p className="text-xs truncate opacity-70 mt-1" style={{ color: "var(--text-muted)" }}>
                      {item.description}
                    </p>
                  </div>

                  <div className="flex gap-2 shrink-0">
                    <motion.button
                      onClick={() => startEdit(item)}
                      className="p-2 rounded-xl cursor-pointer"
                      style={{
                        background: editing === item.id ? "var(--accent-primary)" : "var(--bg-glass)",
                        border: "1px solid var(--border-glass)",
                        color: editing === item.id ? "white" : "var(--accent-primary)",
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Edit3 size={16} />
                    </motion.button>
                    <motion.button
                      onClick={() => handleDelete(item.id)}
                      className="p-2 rounded-xl cursor-pointer"
                      style={{
                        background: "rgba(255, 50, 50, 0.1)",
                        border: "1px solid rgba(255, 50, 50, 0.2)",
                        color: "#ff5555",
                      }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                    >
                      <Trash2 size={16} />
                    </motion.button>
                  </div>
                </div>
              </motion.div>
            ))}

            {items.length === 0 && (
              <div className="glass-card p-12 text-center">
                <p style={{ color: "var(--text-muted)" }}>No experience entries found. Click &quot;Add Experience&quot; to begin.</p>
              </div>
            )}
          </div>

          {/* Right Column: Dynamic Form Display */}
          <div className="lg:col-span-5 sticky top-6">
            <AnimatePresence mode="wait">
              {creating ? (
                <div key="create-form">
                  {renderForm(handleCreate, "Create Entry")}
                </div>
              ) : editing ? (
                <div key="edit-form">
                  {renderForm(() => handleUpdate(editing), "Update Entry")}
                </div>
              ) : (
                <motion.div
                  key="empty-state"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="glass-card p-12 text-center border border-dashed"
                  style={{ borderColor: "var(--border-glass)" }}
                >
                  <Plus size={32} className="mx-auto mb-4 opacity-50" style={{ color: "var(--text-muted)" }} />
                  <p style={{ color: "var(--text-muted)" }}>Select an entry to edit or add a new one.</p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
