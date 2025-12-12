/* eslint-disable react-hooks/rules-of-hooks */
import React, { useState } from 'react';
import './QuestionManager.css';

// Dữ liệu giả lập (Mock Data)
const initialQuestions = [
  { id: 101, content: "Đâu là thủ đô của Việt Nam?", type: 'Trắc nghiệm', topic: 'Địa lý', difficulty: 'easy', tags: ['#dialy', '#coban'] },
  { id: 102, content: "Nước sôi ở 100 độ C trong điều kiện tiêu chuẩn.", type: 'Đúng/Sai', topic: 'Vật lý', difficulty: 'medium', tags: ['#vatly'] },
  { id: 103, content: "Viết đoạn văn mô tả AI.", type: 'Tự luận', topic: 'Tin học', difficulty: 'hard', tags: ['#congnghe'] },
];

function QuestionManager() {
  const [questions, setQuestions] = useState(initialQuestions);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [filterCategory, setFilterCategory] = useState('All');
  
  // State cho form tạo mới
  const [newQuestion, setNewQuestion] = useState({
    type: 'mcq',
    content: '',
    difficulty: 'easy'
  });

  const handleOpenModal = () => setIsModalOpen(true);
  const handleCloseModal = () => setIsModalOpen(false);

  // Xử lý thêm câu hỏi (Giả lập)
  const handleSaveQuestion = () => {
    const q = {
      id: Date.now(),
      content: newQuestion.content || "Câu hỏi mới chưa có nội dung",
      type: newQuestion.type === 'mcq' ? 'Trắc nghiệm' : newQuestion.type === 'tf' ? 'Đúng/Sai' : 'Tự luận',
      topic: 'Chung',
      difficulty: newQuestion.difficulty,
      tags: ['#new']
    };
    setQuestions([q, ...questions]);
    handleCloseModal();
    // Reset form
    setNewQuestion({ type: 'mcq', content: '', difficulty: 'easy' });
  };

  return (
    <div className="app-container">
      {/* HEADER MÀU CAM */}
      <header className="app-header">
        <div className="logo">
          <i className="fas fa-graduation-cap"></i> LMS Teacher
        </div>
        <nav className="user-nav">
          <span>Xin chào, Giáo viên A</span>
          <div className="user-avatar">GV</div>
        </nav>
      </header>

      {/* MAIN CONTENT Ở GIỮA */}
      <main className="app-main">
        {/* Sidebar Trái */}
        <aside className="sidebar">
          <h3><i className="fas fa-folder"></i> Danh mục</h3>
          <ul className="category-list">
            <li className={filterCategory === 'All' ? 'active' : ''} onClick={() => setFilterCategory('All')}>
              <i className="fas fa-layer-group"></i> Tất cả câu hỏi
            </li>
            <li className={filterCategory === 'Math' ? 'active' : ''} onClick={() => setFilterCategory('Math')}>
              <i className="fas fa-calculator"></i> Toán học
            </li>
            <li className={filterCategory === 'Phys' ? 'active' : ''} onClick={() => setFilterCategory('Phys')}>
              <i className="fas fa-flask"></i> Vật lý
            </li>
            <li className={filterCategory === 'Eng' ? 'active' : ''} onClick={() => setFilterCategory('Eng')}>
              <i className="fas fa-globe"></i> Tiếng Anh
            </li>
          </ul>

          <h3 style={{ marginTop: '20px' }}><i className="fas fa-tags"></i> Thẻ phổ biến</h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '5px' }}>
             <span className="badge-tag">#kiemtra15p</span>
             <span className="badge-tag">#hocky1</span>
             <span className="badge-tag">#tracnghiem</span>
          </div>
        </aside>

        {/* Content Phải */}
        <section className="content-area">
          <div className="page-header">
            <h2>Quản lý Ngân hàng câu hỏi</h2>
            <div>
              <button className="btn btn-outline" style={{marginRight: '10px'}}>
                <i className="fas fa-file-import"></i> Nhập Excel
              </button>
              <button className="btn btn-primary" onClick={handleOpenModal}>
                <i className="fas fa-plus"></i> Tạo câu hỏi
              </button>
            </div>
          </div>

          {/* Toolbar */}
          <div className="toolbar">
            <div className="search-box">
              <i className="fas fa-search"></i>
              <input type="text" placeholder="Tìm kiếm câu hỏi..." />
            </div>
            <select className="filter-select">
              <option value="">Loại câu hỏi</option>
              <option value="mcq">Trắc nghiệm</option>
              <option value="tf">Đúng/Sai</option>
            </select>
            <select className="filter-select">
              <option value="">Độ khó</option>
              <option value="easy">Dễ</option>
              <option value="medium">Trung bình</option>
              <option value="hard">Khó</option>
            </select>
          </div>

          {/* Table */}
          <table className="question-table">
            <thead>
              <tr>
                <th style={{ width: '5%' }}><input type="checkbox" /></th>
                <th style={{ width: '45%' }}>Nội dung</th>
                <th style={{ width: '15%' }}>Loại</th>
                <th style={{ width: '15%' }}>Chủ đề</th>
                <th style={{ width: '10%' }}>Độ khó</th>
                <th style={{ width: '10%' }}>Hành động</th>
              </tr>
            </thead>
            <tbody>
              {questions.map((q) => (
                <tr key={q.id}>
                  <td><input type="checkbox" /></td>
                  <td>
                    <div style={{ fontWeight: 500 }}>{q.content}</div>
                    <div style={{ fontSize: '12px', color: '#888', marginTop: '4px' }}>
                      ID: {q.id} | {q.tags.map(t => <span key={t} style={{marginRight: '5px'}}>{t}</span>)}
                    </div>
                  </td>
                  <td>
                    {q.type === 'Trắc nghiệm' && <i className="fas fa-list-ul" style={{marginRight: 5, color: 'orange'}}></i>}
                    {q.type === 'Đúng/Sai' && <i className="fas fa-check-circle" style={{marginRight: 5, color: 'green'}}></i>}
                    {q.type === 'Tự luận' && <i className="fas fa-pen-alt" style={{marginRight: 5, color: 'blue'}}></i>}
                    {q.type}
                  </td>
                  <td>{q.topic}</td>
                  <td>
                    <span className={`badge badge-${q.difficulty}`}>
                      {q.difficulty === 'easy' ? 'Dễ' : q.difficulty === 'medium' ? 'TB' : 'Khó'}
                    </span>
                  </td>
                  <td>
                    <button className="action-btn" title="Xem"><i className="fas fa-eye"></i></button>
                    <button className="action-btn" title="Sửa"><i className="fas fa-edit"></i></button>
                    <button className="action-btn delete" title="Xóa"><i className="fas fa-trash-alt"></i></button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          
          <div style={{marginTop: '20px', textAlign: 'right', fontSize: '14px', color: '#666'}}>
             Hiển thị {questions.length} kết quả
          </div>
        </section>
      </main>

      {/* FOOTER MÀU CAM */}
      <footer className="app-footer">
        <p>&copy; 2024 LMS Platform. Hệ thống quản lý học tập trực tuyến.</p>
      </footer>

      {/* MODAL */}
      {isModalOpen && (
        <div className="modal-overlay" onClick={(e) => { if(e.target.className === 'modal-overlay') handleCloseModal() }}>
          <div className="modal-content">
            <div style={{display:'flex', justifyContent:'space-between', alignItems:'center', marginBottom: '20px'}}>
               <h2 style={{color: 'var(--primary-color)', margin:0}}>Tạo câu hỏi mới</h2>
               <button onClick={handleCloseModal} style={{background:'none', border:'none', fontSize:'20px', cursor:'pointer'}}>&times;</button>
            </div>
            
            <form onSubmit={(e) => e.preventDefault()}>
              <div className="form-group">
                <label>Loại câu hỏi</label>
                <select 
                  className="form-control" 
                  value={newQuestion.type}
                  onChange={(e) => setNewQuestion({...newQuestion, type: e.target.value})}
                >
                  <option value="mcq">Trắc nghiệm (Multiple Choice)</option>
                  <option value="tf">Đúng/Sai (True/False)</option>
                  <option value="essay">Tự luận (Short Answer)</option>
                </select>
              </div>

              <div className="form-group">
                <label>Nội dung câu hỏi</label>
                <textarea 
                  className="form-control" 
                  rows="3" 
                  placeholder="Nhập nội dung..."
                  value={newQuestion.content}
                  onChange={(e) => setNewQuestion({...newQuestion, content: e.target.value})}
                ></textarea>
              </div>

              {/* Render có điều kiện dựa trên loại câu hỏi */}
              {newQuestion.type === 'mcq' && (
                <div className="form-group" style={{background: '#f9f9f9', padding: '15px', borderRadius: '5px'}}>
                   <label>Cài đặt đáp án</label>
                   {['A', 'B', 'C', 'D'].map((opt) => (
                     <div key={opt} style={{marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '10px'}}>
                        <input type="radio" name="correct_ans" />
                        <span style={{fontWeight:'bold'}}>{opt}.</span>
                        <input type="text" className="form-control" placeholder={`Đáp án ${opt}`} />
                     </div>
                   ))}
                </div>
              )}

              {newQuestion.type === 'tf' && (
                 <div className="form-group" style={{background: '#f9f9f9', padding: '15px', borderRadius: '5px'}}>
                    <label>Đáp án đúng là:</label>
                    <select className="form-control">
                        <option>Đúng (True)</option>
                        <option>Sai (False)</option>
                    </select>
                 </div>
              )}

              <div style={{display:'flex', gap:'20px'}}>
                 <div className="form-group" style={{flex:1}}>
                    <label>Độ khó</label>
                    <select 
                      className="form-control"
                      value={newQuestion.difficulty}
                      onChange={(e) => setNewQuestion({...newQuestion, difficulty: e.target.value})}
                    >
                        <option value="easy">Dễ</option>
                        <option value="medium">Trung bình</option>
                        <option value="hard">Khó</option>
                    </select>
                 </div>
                 <div className="form-group" style={{flex:1}}>
                    <label>Điểm số</label>
                    <input type="number" className="form-control" defaultValue={1} />
                 </div>
              </div>

              <div className="modal-actions">
                <button className="btn btn-outline" onClick={handleCloseModal} style={{marginRight: '10px'}}>Hủy</button>
                <button className="btn btn-primary" onClick={handleSaveQuestion}>Lưu lại</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default QuestionManager;