import { useState } from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import 'bootstrap/dist/js/bootstrap.bundle.min.js';
import { useData } from '../context/DataContext';
import Filtros from '../components/Filtros';

const Dashboard = () => {
  const { loading, error, getMetrics, getDistribuicaoFaixaEtaria, getDistribuicaoCategorias, getEstoqueResumido, getMockupCamisas } = useData();
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [imagemAtiva, setImagemAtiva] = useState('frente');

  // Obter métricas do contexto
  const metrics = getMetrics();

  // Obter dados de distribuição
  const distribuicaoFaixaEtaria = getDistribuicaoFaixaEtaria();
  const distribuicaoCategorias = getDistribuicaoCategorias();
  const estoqueResumido = getEstoqueResumido();

  // Obter mockups de camisetas
  const mockupCamisas = getMockupCamisas();


  if (loading) {
    return (
      <div className="container mt-5">
        <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '400px' }}>
          <div className="spinner-border text-primary" role="status">
            <span className="visually-hidden">Carregando...</span>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="container mt-5">
        <div className="alert alert-danger" role="alert">
          <h4 className="alert-heading">Erro ao carregar dados</h4>
          <p>{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="container-fluid py-4">
      {/* Logos */}
      <div className="row mb-4">
        <div className="col-12">
          <div className="d-flex flex-wrap justify-content-center align-items-center gap-4">
            <img
              src="/images/bb_logo.webp"
              alt="Banco do Brasil Logo"
              className="img-fluid"
              style={{
                height: 'auto',
                width: '100%',
                maxWidth: '150px',
                maxHeight: '120px',
                objectFit: 'contain'
              }}
            />
            <img
              src="/images/logo-south_summit.png"
              alt="South Summit Logo"
              className="img-fluid"
              style={{
                height: 'auto',
                width: '100%',
                maxWidth: '280px',
                maxHeight: '140px',
                objectFit: 'contain'
              }}
            />
          </div>
        </div>
      </div>

      {/* Componente de Filtros */}
      <Filtros />

      {/* Cards de Métricas */}
      <div className="row g-3 mb-4">
        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2 text-muted">Total de Participantes</h6>
                  <h2 className="card-title mb-0 mt-2" style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#0d6efd' }}>
                    {(metrics.totalUsuariosComAtivacoes > 0 ? metrics.totalUsuariosComAtivacoes : distribuicaoCategorias.reduce((acc, c) => acc + c.quantidade, 0))}
                  </h2>
                </div>
                <div className="bg-primary bg-opacity-10 rounded-circle p-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#0d6efd" className="bi bi-people-fill" viewBox="0 0 16 16">
                    <path d="M7 14s-1 0-1-1 1-4 5-4 5 3 5 4-1 1-1 1H7Zm4-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6Zm-5.784 6A2.238 2.238 0 0 1 5 13c0-1.355.68-2.75 1.936-3.72A6.325 6.325 0 0 0 5 9c-4 0-5 3-5 4s1 1 1 1h4.216ZM4.5 8a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2 text-muted">Total de Mockups Criados</h6>
                  <h2 className="card-title mb-0 mt-2" style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#198754' }}>
                    {mockupCamisas.length}
                  </h2>
                </div>
                <div className="bg-success bg-opacity-10 rounded-circle p-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#198754" className="bi bi-check-circle-fill" viewBox="0 0 16 16">
                    <path d="M16 8A8 8 0 1 1 0 8a8 8 0 0 1 16 0zm-3.97-3.03a.75.75 0 0 0-1.08.022L7.477 9.417 5.384 7.323a.75.75 0 0 0-1.06 1.06L6.97 11.03a.75.75 0 0 0 1.079-.02l3.992-4.99a.75.75 0 0 0-.01-1.05z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="col-md-4">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <div className="d-flex justify-content-between align-items-center">
                <div>
                  <h6 className="card-subtitle mb-2 text-muted">Itens em Estoque</h6>
                  <h2 className="card-title mb-0 mt-2" style={{ fontSize: '2.5rem', fontWeight: 'bold', color: '#fd7e14' }}>
                    {estoqueResumido.total}
                  </h2>
                  <small className="text-muted">unidades disponíveis</small>
                </div>
                <div className="rounded-circle p-3" style={{ backgroundColor: 'rgba(253, 126, 20, 0.1)' }}>
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#fd7e14" className="bi bi-box-seam-fill" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M15.528 2.973a.75.75 0 0 1 .472.696v8.662a.75.75 0 0 1-.472.696l-7.25 2.9a.75.75 0 0 1-.557 0l-7.25-2.9A.75.75 0 0 1 0 12.331V3.669a.75.75 0 0 1 .471-.696L7.443.184l.01-.003.012-.004a.75.75 0 0 1 .534.003l.009.003L15.528 2.973zm-3.999 7.53-6.498 2.6-.002 2.42 6.5-2.6V10.5zM8.5 13.51l6.5-2.6V3.653L8.5 6.252v7.258zM7.5 6.252 1 3.653v7.257l6.5 2.6V6.252zm.75-4.38L2.808 3.99 8 5.99l5.193-1.998L8.25 1.872z"/>
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cards de Distribuição */}
      <div className="row g-3 mb-4">
        {/* Card de Distribuição por Faixa Etária */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#6f42c1" className="bi bi-bar-chart-fill me-2" viewBox="0 0 16 16">
                  <path d="M1 11a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v3a1 1 0 0 1-1 1H2a1 1 0 0 1-1-1v-3zm5-4a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V7zm5-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1h-2a1 1 0 0 1-1-1V2z"/>
                </svg>
                Distribuição por Faixa Etária
              </h5>
              <p className="text-muted small mb-3">Distribuição dos usuários por faixa etária</p>
              <div className="table-responsive">
                <table className="table table-sm table-hover">
                  <thead>
                    <tr>
                      <th>Faixa Etária</th>
                      <th className="text-end" style={{ width: '100px' }}>Quantidade</th>
                      <th className="text-end">Percentual</th>
                    </tr>
                  </thead>
                  <tbody>
                    {distribuicaoFaixaEtaria.map((item) => (
                      <tr key={item.faixa}>
                        <td>{item.label}</td>
                        <td className="text-end" style={{ width: '100px' }}>
                          <span className="badge bg-primary">{item.quantidade}</span>
                        </td>
                        <td className="text-end">
                          <div className="d-flex align-items-center justify-content-end">
                            <div className="progress me-2" style={{ width: '100px', height: '20px' }}>
                              <div
                                className="progress-bar bg-primary"
                                role="progressbar"
                                style={{ width: `${item.percentual}%` }}
                                aria-valuenow={item.percentual}
                                aria-valuemin="0"
                                aria-valuemax="100"
                              ></div>
                            </div>
                            <strong>{item.percentual}%</strong>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>

        {/* Card de Distribuição por Categoria */}
        <div className="col-md-6">
          <div className="card border-0 shadow-sm h-100">
            <div className="card-body">
              <h5 className="card-title mb-3">
                <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" fill="#0d6efd" className="bi bi-tags-fill me-2" viewBox="0 0 16 16">
                  <path d="M2 2a1 1 0 0 1 1-1h4.586a1 1 0 0 1 .707.293l7 7a1 1 0 0 1 0 1.414l-4.586 4.586a1 1 0 0 1-1.414 0l-7-7A1 1 0 0 1 2 6.586V2zm3.5 4a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z"/>
                  <path d="M1.293 7.793A1 1 0 0 1 1 7.086V2a1 1 0 0 0-1 1v4.586a1 1 0 0 0 .293.707l7 7a1 1 0 0 0 1.414 0l.043-.043-7.457-7.457z"/>
                </svg>
                Distribuição por Categoria
              </h5>
              <p className="text-muted small mb-3">Perfil dos participantes cadastrados no evento</p>
              <div className="table-responsive">
                <table className="table table-sm table-hover">
                  <thead>
                    <tr>
                      <th>Categoria</th>
                      <th className="text-end" style={{ width: '80px' }}>Qtd</th>
                      <th className="text-end">%</th>
                    </tr>
                  </thead>
                  <tbody>
                    {distribuicaoCategorias.length > 0 ? distribuicaoCategorias.map((item, idx) => {
                      const colors = ['#0d6efd', '#198754', '#fd7e14', '#6f42c1', '#17a2b8', '#dc3545', '#ffc107'];
                      const color = colors[idx % colors.length];
                      return (
                        <tr key={item.categoria}>
                          <td>
                            <span className="me-2" style={{ display: 'inline-block', width: 10, height: 10, borderRadius: '50%', backgroundColor: color }}></span>
                            {item.categoria}
                          </td>
                          <td className="text-end">
                            <span className="badge" style={{ backgroundColor: color }}>{item.quantidade}</span>
                          </td>
                          <td className="text-end">
                            <div className="d-flex align-items-center justify-content-end">
                              <div className="progress me-2" style={{ width: '80px', height: '16px' }}>
                                <div className="progress-bar" role="progressbar" style={{ width: `${item.percentual}%`, backgroundColor: color }} aria-valuenow={item.percentual} aria-valuemin="0" aria-valuemax="100" />
                              </div>
                              <strong style={{ minWidth: '40px' }}>{item.percentual}%</strong>
                            </div>
                          </td>
                        </tr>
                      );
                    }) : (
                      <tr><td colSpan="3" className="text-center text-muted">Nenhum dado disponível</td></tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Carrossel de Mockups de Camisetas */}
      {mockupCamisas.length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#0d6efd" className="me-2" viewBox="0 0 16 16">
                    <path d="M10.854.146a.5.5 0 0 0-.707 0L9.5.793 8.707.146a.5.5 0 0 0-.707 0l-.5.5a.5.5 0 0 0 0 .707l.146.147L5.5 5H2a.5.5 0 0 0-.5.5v.5H1a.5.5 0 0 0-.5.5v6a.5.5 0 0 0 .5.5h.5v.5a.5.5 0 0 0 .5.5h11a.5.5 0 0 0 .5-.5V13h.5a.5.5 0 0 0 .5-.5v-6a.5.5 0 0 0-.5-.5h-.5V5H11l-2.146-3.5.146-.147a.5.5 0 0 0 0-.707l-.5-.5z"/>
                  </svg>
                  <h5 className="card-title mb-0">Mockups de Camisetas</h5>
                  <span className="ms-3 badge bg-primary">{mockupCamisas.length} mockups criados</span>
                </div>
                <p className="text-muted small mb-4">Camisetas personalizadas criadas pelos participantes no evento</p>

                <div className="row g-0 align-items-center">
                  {/* Botão anterior */}
                  <div className="col-auto">
                    <button
                      className="btn btn-outline-secondary rounded-circle"
                      style={{ width: 40, height: 40, padding: 0 }}
                      onClick={() => { setCarouselIndex(i => (i - 1 + mockupCamisas.length) % mockupCamisas.length); setImagemAtiva('frente'); }}
                      disabled={mockupCamisas.length <= 1}
                    >
                      ‹
                    </button>
                  </div>

                  {/* Conteúdo do slide */}
                  <div className="col px-3">
                    {(() => {
                      const camisa = mockupCamisas[carouselIndex];
                      const statusColors = { pendente: '#fd7e14', aprovado: '#198754', rejeitado: '#dc3545' };
                      const statusColor = statusColors[camisa.status_mockup] || '#6c757d';
                      const imagemSrc = camisa[`${imagemAtiva}_base_64`];
                      return (
                        <div className="row align-items-start g-4">
                          {/* Imagem */}
                          <div className="col-md-5 text-center">
                            {imagemSrc ? (
                              <img
                                src={imagemSrc}
                                alt={`Camiseta ${imagemAtiva}`}
                                style={{ maxHeight: 320, maxWidth: '100%', objectFit: 'contain', borderRadius: 8, border: '1px solid #e0e0e0' }}
                              />
                            ) : (
                              <div className="d-flex align-items-center justify-content-center bg-light rounded" style={{ height: 320 }}>
                                <span className="text-muted">Sem imagem</span>
                              </div>
                            )}
                            {/* Seletor de vista */}
                            <div className="d-flex justify-content-center gap-2 mt-3">
                              {['frente', 'verso', 'costas'].map(v => (
                                <button
                                  key={v}
                                  className={`btn btn-sm ${imagemAtiva === v ? 'btn-primary' : 'btn-outline-secondary'}`}
                                  onClick={() => setImagemAtiva(v)}
                                  disabled={!camisa[`${v}_base_64`]}
                                >
                                  {v.charAt(0).toUpperCase() + v.slice(1)}
                                </button>
                              ))}
                            </div>
                          </div>

                          {/* Dados */}
                          <div className="col-md-7">
                            <div className="d-flex align-items-center gap-2 mb-3">
                              <span className="badge rounded-pill" style={{ backgroundColor: statusColor, fontSize: '0.85rem', padding: '5px 12px' }}>
                                {camisa.status_mockup || 'N/D'}
                              </span>
                              <span className="text-muted small">#{carouselIndex + 1} / {mockupCamisas.length}</span>
                            </div>

                            <div className="row g-2 mb-3">
                              <div className="col-6">
                                <div className="p-2 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                  <div className="text-muted small">Tamanho</div>
                                  <strong>{camisa.tamanho || 'N/D'}</strong>
                                </div>
                              </div>
                              <div className="col-6">
                                <div className="p-2 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                  <div className="text-muted small">Pontos Gastos</div>
                                  <strong>{camisa.pontos_gastos ?? 'N/D'}</strong>
                                </div>
                              </div>
                              <div className="col-6">
                                <div className="p-2 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                  <div className="text-muted small">Etapas Usadas</div>
                                  <strong>{camisa.etapas_usadas ?? 'N/D'}</strong>
                                </div>
                              </div>
                              <div className="col-6">
                                <div className="p-2 rounded" style={{ backgroundColor: '#f8f9fa' }}>
                                  <div className="text-muted small">Criado em</div>
                                  <strong style={{ fontSize: '0.85rem' }}>
                                    {camisa.created_at ? new Date(camisa.created_at).toLocaleDateString('pt-BR') : 'N/D'}
                                  </strong>
                                </div>
                              </div>
                            </div>

                            {camisa.estoque && (
                              <div className="p-3 rounded mb-2" style={{ backgroundColor: '#e8f4fd', border: '1px solid #b8d9f5' }}>
                                <div className="text-muted small mb-1">Estoque vinculado</div>
                                <div className="d-flex gap-3 flex-wrap">
                                  <span><strong>Cor:</strong> {camisa.estoque.cor || 'N/D'}</span>
                                  <span><strong>Tam:</strong> {camisa.estoque.tamanho || 'N/D'}</span>
                                  <span><strong>Disponível:</strong> {camisa.estoque.quantidade_disponivel ?? 'N/D'}</span>
                                </div>
                              </div>
                            )}

                            {camisa.usuario && (
                              <div className="p-3 rounded" style={{ backgroundColor: '#e8f5e9', border: '1px solid #a5d6a7' }}>
                                <div className="text-muted small mb-1">Participante</div>
                                <div className="d-flex gap-3 flex-wrap">
                                  <span><strong>Usuário:</strong> {camisa.usuario.username || 'N/D'}</span>
                                  <span><strong>Categoria:</strong> {camisa.usuario.categoria || 'N/D'}</span>
                                </div>
                              </div>
                            )}
                          </div>
                        </div>
                      );
                    })()}
                  </div>

                  {/* Botão próximo */}
                  <div className="col-auto">
                    <button
                      className="btn btn-outline-secondary rounded-circle"
                      style={{ width: 40, height: 40, padding: 0 }}
                      onClick={() => { setCarouselIndex(i => (i + 1) % mockupCamisas.length); setImagemAtiva('frente'); }}
                      disabled={mockupCamisas.length <= 1}
                    >
                      ›
                    </button>
                  </div>
                </div>

                {/* Indicadores */}
                {mockupCamisas.length > 1 && (
                  <div className="d-flex justify-content-center gap-1 mt-3 flex-wrap">
                    {mockupCamisas.map((_, i) => (
                      <button
                        key={i}
                        onClick={() => { setCarouselIndex(i); setImagemAtiva('frente'); }}
                        style={{
                          width: 8, height: 8, borderRadius: '50%', padding: 0, border: 'none',
                          backgroundColor: i === carouselIndex ? '#0d6efd' : '#dee2e6',
                          cursor: 'pointer'
                        }}
                      />
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Card de Estoque de Brindes */}
      {estoqueResumido.itens.length > 0 && (
        <div className="row mb-4">
          <div className="col-12">
            <div className="card border-0 shadow-sm">
              <div className="card-body">
                <div className="d-flex align-items-center mb-3">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="#fd7e14" className="bi bi-box-seam-fill me-2" viewBox="0 0 16 16">
                    <path fillRule="evenodd" d="M15.528 2.973a.75.75 0 0 1 .472.696v8.662a.75.75 0 0 1-.472.696l-7.25 2.9a.75.75 0 0 1-.557 0l-7.25-2.9A.75.75 0 0 1 0 12.331V3.669a.75.75 0 0 1 .471-.696L7.443.184l.01-.003.012-.004a.75.75 0 0 1 .534.003l.009.003L15.528 2.973zm-3.999 7.53-6.498 2.6-.002 2.42 6.5-2.6V10.5zM8.5 13.51l6.5-2.6V3.653L8.5 6.252v7.258zM7.5 6.252 1 3.653v7.257l6.5 2.6V6.252zm.75-4.38L2.808 3.99 8 5.99l5.193-1.998L8.25 1.872z"/>
                  </svg>
                  <h5 className="card-title mb-0">Estoque de Brindes</h5>
                  <span className="ms-3 badge bg-warning text-dark">{estoqueResumido.total} unidades disponíveis</span>
                </div>
                <p className="text-muted small mb-4">Distribuição do estoque por cor e tamanho</p>
                <div className="row g-3">
                  {estoqueResumido.itens.map((item) => (
                    <div key={item.cor} className="col-md-4 col-lg-3">
                      <div className="p-3 rounded border" style={{ backgroundColor: '#fff9f0' }}>
                        <div className="d-flex justify-content-between align-items-center mb-2">
                          <strong className="text-capitalize">{item.cor}</strong>
                          <span className="badge bg-warning text-dark">{item.total} un.</span>
                        </div>
                        <div className="d-flex flex-wrap gap-1">
                          {Object.entries(item.tamanhos).sort().map(([tam, qtd]) => (
                            <span key={tam} className="badge rounded-pill" style={{ backgroundColor: '#fd7e14', fontSize: '0.75rem' }}>
                              {tam}: {qtd}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}




    </div>
  );
};

export default Dashboard;
