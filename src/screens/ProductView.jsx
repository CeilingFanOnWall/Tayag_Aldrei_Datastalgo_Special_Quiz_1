import React, { useState } from 'react'
import { Row, Col, Form, Button, Card } from 'react-bootstrap'
import products from '../products'
import Product from '../components/Product'

function ProductView() {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('All')
  const [sortBy, setSortBy] = useState('default')
  const [minRating, setMinRating] = useState(0)

  const categories = ['All', ...Array.from(new Set(products.map(p => p.category)))]

  const filtered = products.filter(p => {
    const q = query.trim().toLowerCase()
    const matchesQuery =
      q === '' ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q)
    const matchesCategory = category === 'All' || p.category === category
    const matchesRating = p.rating >= minRating
    return matchesQuery && matchesCategory && matchesRating
  })

  const sorted = (() => {
    const arr = filtered.slice()
    switch (sortBy) {
      case 'price-asc':
        arr.sort((a, b) => a.price - b.price)
        break
      case 'price-desc':
        arr.sort((a, b) => b.price - a.price)
        break
      case 'rating-desc':
        arr.sort((a, b) => b.rating - a.rating)
        break
      case 'reviews-desc':
        arr.sort((a, b) => b.numReviews - a.numReviews)
        break
      default:
        break
    }
    return arr
  })()

  return (
    <div>
      <h1>Latest Products</h1>

      <Row>
        <Col lg={3} className="mb-4">
          <Card className="shadow-sm sticky-top" style={{ top: '20px', maxHeight: 'calc(100vh - 40px)' }}>
            <Card.Header className="bg-primary text-white">
              <h5 className="mb-0">
                <i className="fas fa-filter me-2"></i>
                Filters
              </h5>
            </Card.Header>
            <Card.Body style={{ overflowY: 'auto', maxHeight: 'calc(100vh - 120px)' }}>
              <Form>
                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    <i className="fas fa-search me-2"></i>
                    Search
                  </Form.Label>
                  <Form.Control
                    type="text"
                    placeholder="Search products..."
                    value={query}
                    onChange={e => setQuery(e.target.value)}
                    aria-label="Search products"
                  />
                </Form.Group>

                <fieldset className="mb-4">
                  <legend className="fw-bold h6">
                    <i className="fas fa-tag me-2"></i>
                    Category
                  </legend>
                  <div className="d-flex flex-column gap-2">
                    {categories.map(cat => (
                      <div key={cat} className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id={`category-${cat}`}
                          checked={category === cat}
                          onChange={() => setCategory(cat)}
                        />
                        <label className="form-check-label" htmlFor={`category-${cat}`}>
                          {cat}
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>

                <fieldset className="mb-4">
                  <legend className="fw-bold h6">
                    <i className="fas fa-star text-warning me-2"></i>
                    Minimum Rating
                  </legend>
                  <div className="d-flex flex-column gap-2">
                    {[0, 1, 2, 3, 4].map(rating => (
                      <div key={rating} className="form-check form-switch">
                        <input
                          className="form-check-input"
                          type="checkbox"
                          id={`rating-${rating}`}
                          checked={minRating === rating}
                          onChange={() => setMinRating(rating)}
                        />
                        <label className="form-check-label" htmlFor={`rating-${rating}`}>
                          {rating === 0 ? (
                            'All Ratings'
                          ) : (
                            <span>
                              {[...Array(rating)].map((_, i) => (
                                <i key={i} className="fas fa-star text-warning"></i>
                              ))}
                              <span className="ms-1">& Up</span>
                            </span>
                          )}
                        </label>
                      </div>
                    ))}
                  </div>
                </fieldset>

                <Form.Group className="mb-4">
                  <Form.Label className="fw-bold">
                    <i className="fas fa-sort me-2"></i>
                    Sort By Price
                  </Form.Label>
                  <Form.Select
                    value={sortBy}
                    onChange={e => setSortBy(e.target.value)}
                    aria-label="Sort products"
                  >
                    <option value="default">Default</option>
                    <option value="price-asc">Price: Low → High</option>
                    <option value="price-desc">Price: High → Low</option>
                  </Form.Select>
                </Form.Group>

                <Button
                  variant="outline-secondary"
                  className="w-100"
                  onClick={() => {
                    setQuery('')
                    setCategory('All')
                    setSortBy('default')
                    setMinRating(0)
                  }}
                  disabled={query === '' && category === 'All' && sortBy === 'default' && minRating === 0}
                >
                  <i className="fas fa-redo me-2"></i>
                  Clear All
                </Button>
              </Form>
            </Card.Body>
          </Card>
        </Col>

        <Col lg={9}>
          <div className="d-flex justify-content-between align-items-center mb-3">
            <p className="text-muted mb-0">
              Showing <strong>{sorted.length}</strong> {sorted.length === 1 ? 'product' : 'products'}
              {category !== 'All' && <span> in <strong>{category}</strong></span>}
              {minRating > 0 && <span> with <strong>{minRating}+ stars</strong></span>}
            </p>
          </div>

          <Row className="g-4">
            {sorted.length > 0 ? (
              sorted.map(product => (
                <Col key={product._id} sm={12} md={6} lg={4}>
                  <Product product={product} />
                </Col>
              ))
            ) : (
              <Col>
                <Card className="text-center py-5">
                  <Card.Body>
                    <i className="fas fa-search fa-3x text-muted mb-3"></i>
                    <h5>No products found</h5>
                    <p className="text-muted">Try adjusting your filters</p>
                  </Card.Body>
                </Card>
              </Col>
            )}
          </Row>
        </Col>
      </Row>

      <div className="page-bottom-spacer" />
    </div>
  )
}

export default ProductView