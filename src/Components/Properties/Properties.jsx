
import { useState, useEffect, useMemo, useCallback } from "react";
import "./Properties.scss";
import PropertyDetailsModal from "../PropertyDetailsModal/PropertyDetailsModal";
import AddPropertyForm from "../AddPropertyForm/AddPropertyForm";
import {
  getPropertyList,
  setPropertyList,
  notifyPropertiesUpdated,
} from "../PropertyStore/PropertyStore";

/* == دوال مساعدة == */
  
/**
 * بنظبط بيانات العقار عشان تبقى شكلها موحد
 */
function normalizeProperty(property) {
  if (!property || typeof property !== "object") {
    return null;
  }

  // استخراج الصور
  let images = [];
  if (Array.isArray(property.images) && property.images.length > 0) {
    for (let i = 0; i < property.images.length; i++) {
      if (property.images[i]) {
        images.push(property.images[i]);
      }
    }
  } else if (property.image) {
    images.push(property.image);
  }

  // الصورة الرئيسية
  let primaryImage = "";
  if (property.image) {
    primaryImage = property.image;
  } else if (images.length > 0) {
    primaryImage = images[0];
  }

  // عدد الغرف
  let bedsValue = "—";
  if (property.beds !== undefined && property.beds !== null) {
    bedsValue = property.beds;
  } else if (property.bedrooms !== undefined && property.bedrooms !== null) {
    bedsValue = property.bedrooms;
  }

  // عدد الحمامات
  let bathsValue = "—";
  if (property.baths !== undefined && property.baths !== null) {
    bathsValue = property.baths;
  } else if (property.bathrooms !== undefined && property.bathrooms !== null) {
    bathsValue = property.bathrooms;
  }

  // التفاصيل والوصف
  let detailsValue = "";
  if (property.details) {
    detailsValue = property.details;
  } else if (property.description) {
    detailsValue = property.description;
  }

  let descriptionValue = "";
  if (property.description) {
    descriptionValue = property.description;
  } else if (property.details) {
    descriptionValue = property.details;
  }

  // المرافق
  let amenitiesValue = [];
  if (Array.isArray(property.amenities)) {
    amenitiesValue = property.amenities;
  }

  return {
    id: property.id,
    image: primaryImage,
    images: images,
    title: property.title || "Untitled Property",
    location: property.location || "",
    price: property.price || "$0",
    type: property.type || "",
    beds: bedsValue,
    baths: bathsValue,
    area: property.area || "",
    status: property.status || "For Sale",
    amenities: amenitiesValue,
    details: detailsValue,
    description: descriptionValue,
  };
}

/**
 * بنطلّع اسم الموقع بشكل موحد عشان الفلترة
 */
function getLocationKey(location) {
  if (!location) {
    return "";
  }

  const lower = location.toLowerCase();

  if (lower.indexOf("new cairo") !== -1) return "New Cairo";
  if (lower.indexOf("maadi") !== -1) return "Maadi";
  if (lower.indexOf("sokhna") !== -1) return "Ain Sokhna";
  if (lower.indexOf("nasr") !== -1) return "Nasr City";
  if (
    lower.indexOf("sheikh zayed") !== -1 ||
    lower.indexOf("october") !== -1 ||
    lower.indexOf("giza") !== -1
  ) {
    return "Giza";
  }

  // لو مفيش تطابق ناخد أول جزء قبل الفاصلة
  const parts = location.split(",");
  if (parts[0]) {
    return parts[0].trim();
  }
  return location;
}

/**
 * بنحوّل الـ ID لرقم عشان نقدر نرتب من الأحدث للأقدم
 */
function idTime(id) {
  const number = parseInt(String(id), 10);
  if (Number.isFinite(number)) {
    return number;
  }
  return 0;
}

/* ======== الأيقونات ========= */

function LocationIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 21s7-6.1 7-12a7 7 0 1 0-14 0c0 5.9 7 12 7 12Z" stroke="currentColor" strokeWidth="2" />
      <circle cx="12" cy="9" r="2" stroke="currentColor" strokeWidth="2" />
    </svg>
  );
}

function BedIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4 18v-7h16v7M4 14h16M7 11V8a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v3" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function BathIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 11h14a2 2 0 0 1 2 2v1H3v-1a2 2 0 0 1 2-2ZM5 11V6a2 2 0 0 1 2-2h2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function AreaIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 5h5M5 5v5M19 5h-5M19 5v5M5 19h5M5 19v-5M19 19h-5M19 19v-5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <circle cx="11" cy="11" r="7" stroke="currentColor" strokeWidth="2" />
      <path d="m16 16 5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function TagIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4 5h8l8 8-7 7-9-9V5Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="8" cy="8" r="1.2" fill="currentColor" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M4 6h16M7 12h10M10 18h4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <rect x="4" y="5" width="16" height="15" rx="2" stroke="currentColor" strokeWidth="2" />
      <path d="M8 3v4M16 3v4M4 10h16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function EditIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="m4 20 4.5-1 10-10a2.1 2.1 0 0 0-3-3l-10 10L4 20Z" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    </svg>
  );
}

function DeleteIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M5 7h14M10 11v6M14 11v6M8 7l1-3h6l1 3M7 7l1 14h8l1-14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function ArrowIcon(props) {
  const direction = props.direction || "right";

  if (direction === "left") {
    return (
      <svg viewBox="0 0 24 24" fill="none">
        <path d="m15 5-7 7 7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="m9 5 7 7-7 7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function PlusIcon() {
  return (
    <svg viewBox="0 0 24 24" fill="none">
      <path d="M12 5v14M5 12h14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

/* =========== الكمبونينت الرئيسي: صفحة العقارات ========= */

const ITEMS_PER_PAGE = 8;

function Properties() {
  // قائمة العقارات
  const [properties, setProperties] = useState([]);

  // العقار المختار لعرض التفاصيل
  const [selectedProperty, setSelectedProperty] = useState(null);

  // العقار الجاري تعديله
  const [editingProperty, setEditingProperty] = useState(null);

  // هل الفورم مفتوح؟
  const [showForm, setShowForm] = useState(false);

  // قيم الفلاتر قبل الضغط على Search
  const [filters, setFilters] = useState({
    type: "",
    location: "",
    status: "",
    sort: "",
  });

  // الفلاتر المطبقة فعلاً بعد Search
  const [appliedFilters, setAppliedFilters] = useState({
    type: "",
    location: "",
    status: "",
    sort: "",
  });

  // رقم الصفحة الحالية
  const [currentPage, setCurrentPage] = useState(1);

  /**
   * بنجيب قائمة العقارات من الـ Store ونظبطها
   */
  const refreshList = useCallback(function () {
    const list = getPropertyList();
    const normalized = [];

    for (let i = 0; i < list.length; i++) {
      const item = normalizeProperty(list[i]);
      if (item) {
        normalized.push(item);
      }
    }

    setProperties(normalized);
  }, []);

  /**
   * أول ما الصفحة تفتح نجيب البيانات + نستنى أي تحديث
   */
  useEffect(
    function () {
      const timer = setTimeout(function () {
        refreshList();
      }, 0);

      function onUpdate() {
        refreshList();
      }

      window.addEventListener("properties-updated", onUpdate);
      window.addEventListener("storage", onUpdate);

      return function () {
        clearTimeout(timer);
        window.removeEventListener("properties-updated", onUpdate);
        window.removeEventListener("storage", onUpdate);
      };
    },
    [refreshList]
  );

  /**
   * بنفلتر ونرتب العقارات حسب الفلاتر المطبقة
   */
  const filteredProperties = useMemo(
    function () {
      let list = properties.slice();

      // فلتر النوع
      if (appliedFilters.type) {
        const typeFilter = appliedFilters.type.toLowerCase();
        const typeFiltered = [];
        for (let t = 0; t < list.length; t++) {
          if (String(list[t].type).toLowerCase() === typeFilter) {
            typeFiltered.push(list[t]);
          }
        }
        list = typeFiltered;
      }

      // فلتر الموقع
      if (appliedFilters.location) {
        const locationFiltered = [];
        for (let l = 0; l < list.length; l++) {
          if (getLocationKey(list[l].location) === appliedFilters.location) {
            locationFiltered.push(list[l]);
          }
        }
        list = locationFiltered;
      }

      // فلتر الحالة
      if (appliedFilters.status) {
        const statusFilter = appliedFilters.status.toLowerCase();
        const statusFiltered = [];
        for (let s = 0; s < list.length; s++) {
          if (String(list[s].status).toLowerCase() === statusFilter) {
            statusFiltered.push(list[s]);
          }
        }
        list = statusFiltered;
      }

      // الترتيب
      if (appliedFilters.sort === "Oldest") {
        list.sort(function (a, b) {
          return idTime(a.id) - idTime(b.id);
        });
      } else {
        list.sort(function (a, b) {
          return idTime(b.id) - idTime(a.id);
        });
      }

      return list;
    },
    [properties, appliedFilters]
  );

  // عدد الصفحات الكلي
  const totalPages = Math.max(1, Math.ceil(filteredProperties.length / ITEMS_PER_PAGE));

  // رقم الصفحة الآمن (مش هيعدي عدد الصفحات)
  const safePage = currentPage > totalPages ? totalPages : currentPage;

  // العقارات اللي هتتعرض في الصفحة الحالية
  const pageItems = useMemo(
    function () {
      const start = (safePage - 1) * ITEMS_PER_PAGE;
      return filteredProperties.slice(start, start + ITEMS_PER_PAGE);
    },
    [filteredProperties, safePage]
  );

  // أرقام الصفحات المعروضة في الـ Pagination (حد أقصى 5)
  const pageNumbers = useMemo(
    function () {
      const maxButtons = 5;
      const numbers = [];

      if (totalPages <= maxButtons) {
        for (let i = 1; i <= totalPages; i++) {
          numbers.push(i);
        }
        return numbers;
      }

      let start = safePage - 2;
      if (start < 1) start = 1;

      let end = start + maxButtons - 1;
      if (end > totalPages) end = totalPages;

      start = end - maxButtons + 1;
      if (start < 1) start = 1;

      for (let n = start; n <= end; n++) {
        numbers.push(n);
      }

      return numbers;
    },
    [safePage, totalPages]
  );

  /* ========== الدوال بتاعة الأحداث ========= */

  // لما اليوزر يغيّر فلتر
  function handleFilterChange(key, value) {
    setFilters(function (prev) {
      const next = {
        type: prev.type,
        location: prev.location,
        status: prev.status,
        sort: prev.sort,
      };
      next[key] = value;
      return next;
    });
  }

  // لما يدوس Search → نطبّق الفلاتر ونرجّع لأول صفحة
  function handleSearch() {
    setAppliedFilters({
      type: filters.type,
      location: filters.location,
      status: filters.status,
      sort: filters.sort,
    });
    setCurrentPage(1);
  }

  // حذف عقار
  function handleDelete(event, propertyId) {
    event.stopPropagation();

    const confirmed = window.confirm("Are you sure you want to delete this property?");
    if (!confirmed) return;

    const list = getPropertyList();
    const next = [];
    for (let i = 0; i < list.length; i++) {
      if (list[i].id !== propertyId) {
        next.push(list[i]);
      }
    }

    setPropertyList(next);
    notifyPropertiesUpdated();

    // لو العقار المحذوف كان مفتوح في التفاصيل نقفّله
    setSelectedProperty(function (prev) {
      if (prev && prev.id === propertyId) return null;
      return prev;
    });
  }

  // فتح فورم التعديل
  function handleEdit(event, property) {
    event.stopPropagation();
    setSelectedProperty(null);
    setEditingProperty(property);
    setShowForm(true);
  }

  // فتح فورم إضافة عقار جديد
  function handleAddNew() {
    setEditingProperty(null);
    setShowForm(true);
  }

  // قفل الفورم من غير حفظ
  function handleFormClose() {
    setShowForm(false);
    setEditingProperty(null);
    refreshList();
  }

  // لما الحفظ ينجح
  function handleFormSuccess() {
    setShowForm(false);
    setEditingProperty(null);
    refreshList();
  }

  // لما اليوزر يدوس على كارت عقار
  function handleCardClick(property) {
    setSelectedProperty(property);
  }

  // دعم فتح التفاصيل بالكيبورد
  function handleCardKeyDown(event, property) {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedProperty(property);
    }
  }

  // الصفحة اللي قبلها
  function handlePrevPage() {
    setCurrentPage(function (p) {
      if (p <= 1) return 1;
      return p - 1;
    });
  }

  // الصفحة اللي بعدها
  function handleNextPage() {
    setCurrentPage(function (p) {
      if (p >= totalPages) return totalPages;
      return p + 1;
    });
  }

  // قفل Modal التفاصيل
  function handleCloseDetails() {
    setSelectedProperty(null);
  }

  // نص عدد العقارات
  let countText = "No properties found";
  if (filteredProperties.length === 1) {
    countText = "1 property";
  } else if (filteredProperties.length > 1) {
    countText = filteredProperties.length + " properties";
  }

  return (
    <main className="properties-page">
      {/* الفلاتر */}
      <section className="properties-filters">
        <div className="filter-item">
          <TagIcon />
          <select value={filters.type} onChange={function (e) { handleFilterChange("type", e.target.value); }}>
            <option value="">All Types</option>
            <option value="Villa">Villa</option>
            <option value="Apartment">Apartment</option>
            <option value="House">House</option>
          </select>
        </div>

        <div className="filter-item">
          <LocationIcon />
          <select value={filters.location} onChange={function (e) { handleFilterChange("location", e.target.value); }}>
            <option value="">All Locations</option>
            <option value="New Cairo">New Cairo</option>
            <option value="Maadi">Maadi</option>
            <option value="Giza">Giza</option>
            <option value="Ain Sokhna">Ain Sokhna</option>
            <option value="Nasr City">Nasr City</option>
          </select>
        </div>

        <div className="filter-item">
          <FilterIcon />
          <select value={filters.status} onChange={function (e) { handleFilterChange("status", e.target.value); }}>
            <option value="">All Status</option>
            <option value="For Sale">For Sale</option>
            <option value="For Rent">For Rent</option>
          </select>
        </div>

        <div className="filter-item">
          <CalendarIcon />
          <select value={filters.sort} onChange={function (e) { handleFilterChange("sort", e.target.value); }}>
            <option value="">All</option>
            <option value="Newest">Newest</option>
            <option value="Oldest">Oldest</option>
          </select>
        </div>

        <button type="button" className="properties-search-btn" onClick={handleSearch}>
          <SearchIcon />
          <span>Search</span>
        </button>
      </section>

      {/* شريط العدد + زر الإضافة */}
      <div className="properties-toolbar">
        <p className="properties-count">{countText}</p>
        <button type="button" className="properties-add-btn" onClick={handleAddNew}>
          <PlusIcon />
          <span>Add Property</span>
        </button>
      </div>

      {/* شبكة العقارات */}
      {pageItems.length > 0 ? (
        <section className="properties-grid">
          {pageItems.map(function (property) {
            return (
              <article
                className="property-card"
                key={property.id}
                onClick={function () { handleCardClick(property); }}
                role="button"
                tabIndex={0}
                onKeyDown={function (event) { handleCardKeyDown(event, property); }}
              >
                <div className="property-card-image">
                  {property.image ? (
                    <img src={property.image} alt={property.title} />
                  ) : (
                    <div className="property-card-image-fallback"><span>Photo</span></div>
                  )}
                  <span className="property-sale-badge">{property.status}</span>
                </div>

                <div className="property-card-content">
                  <div className="property-title-row"><h2>{property.title}</h2></div>
                  <div className="property-location"><LocationIcon /><span>{property.location}</span></div>
                  <div className="property-price-row"><span className="property-price">{property.price}</span></div>
                  <div className="property-details">
                    <div><BedIcon /><span>{property.beds} Beds</span></div>
                    <div><BathIcon /><span>{property.baths} Baths</span></div>
                    <div><AreaIcon /><span>{property.area}</span></div>
                  </div>
                  <div className="property-card-actions">
                    <button type="button" className="delete-property-btn" onClick={function (event) { handleDelete(event, property.id); }}>
                      <DeleteIcon /><span>Delete</span>
                    </button>
                    <button type="button" className="edit-property-btn" onClick={function (event) { handleEdit(event, property); }}>
                      <EditIcon /><span>Edit</span>
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </section>
      ) : (
        <div className="properties-empty">
          <h3>No properties yet</h3>
          <p>Add your first property using the form — it will appear here as a card.</p>
          <button type="button" className="properties-add-btn" onClick={handleAddNew}>
            <PlusIcon /><span>Add Property</span>
          </button>
        </div>
      )}

      {/* الصفحات (Pagination) */}
      {filteredProperties.length > 0 ? (
        <div className="properties-footer">
          <div className="properties-pagination">
            <button type="button" disabled={safePage <= 1} onClick={handlePrevPage} aria-label="Previous page">
              <ArrowIcon direction="left" />
            </button>

            {pageNumbers.map(function (num) {
              let btnClass = "";
              if (num === safePage) btnClass = "active";

              return (
                <button type="button" key={num} className={btnClass} onClick={function () { setCurrentPage(num); }}>
                  {num}
                </button>
              );
            })}

            <button type="button" disabled={safePage >= totalPages} onClick={handleNextPage} aria-label="Next page">
              <ArrowIcon />
            </button>
          </div>
        </div>
      ) : null}

      {/* Modal تفاصيل العقار */}
      {selectedProperty ? (
        <PropertyDetailsModal property={selectedProperty} onClose={handleCloseDetails} />
      ) : null}

      {/* Modal فورم الإضافة / التعديل */}
      {showForm ? (
        <div className="property-form-overlay" role="dialog" aria-modal="true">
          <div className="property-form-panel">
            <div className="property-form-header">
              <h2>{editingProperty ? "Edit Property" : "Add Property"}</h2>
              <button type="button" className="property-form-close" onClick={handleFormClose} aria-label="Close form">×</button>
            </div>
            <div className="property-form-body">
              <AddPropertyForm
                key={editingProperty ? editingProperty.id : "new"}
                initialData={editingProperty}
                onClose={handleFormClose}
                onSuccess={handleFormSuccess}
              />
            </div>
          </div>
        </div>
      ) : null}
    </main>
  );
}

export default Properties;