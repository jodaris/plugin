cat > Modal.tsx <<'X'
export function Modal({ open, onClose, children }) {
  if (!open) return null;
  return <div className="overlay"><div className="box">
    <div onClick={onClose}>x</div>
    <input placeholder="Email" />
    <span style={{ color: '#bbb' }}>We never share this</span>
    {children}
  </div></div>;
}
X
