"use client";

import React from "react";
import { Box } from "lucide-react";
import { MobileStickySearchBar } from "@/components/admin/shared/MobileStickySearchBar";
import { InvoiceModal } from "@/components/account";
import { AdminOrdersSkeleton, OrdersPaginationBar } from "./orders";
import {
  DispatchCardItem,
  DispatchDesktopTable,
  DispatchCourierModal,
  DispatchHandoverModal,
  DispatchDetailsDrawer,
  DispatchMobileFilterModal,
  DispatchFloatingFilterFab,
  DispatchFilterDock,
  DispatchKpiGrid,
  DispatchHeader,
  useAdminPendingDispatch,
} from "./dispatch";

export function AdminPendingDispatchView() {
  const {
    orders,
    isLoading,
    viewMode,
    setViewMode,
    searchQuery,
    setSearchQuery,
    courierFilter,
    setCourierFilter,
    zoneFilter,
    setZoneFilter,
    selectedOrder,
    setSelectedOrder,
    invoiceModalOrder,
    setInvoiceModalOrder,
    currentPage,
    setCurrentPage,
    pageSize,
    dispatchingOrder,
    setDispatchingOrder,
    courierName,
    setCourierName,
    trackingCode,
    setTrackingCode,
    handoverWarningOrder,
    setHandoverWarningOrder,
    showMobileFilters,
    setShowMobileFilters,
    fabPosition,
    handlePointerDown,
    handlePointerMove,
    handlePointerUp,
    pendingQueue,
    metrics,
    filteredQueue,
    totalPages,
    paginatedQueue,
    handleDispatchSubmit,
    handleOpenDispatchModal,
    updateOrderStatus,
  } = useAdminPendingDispatch();

  if (isLoading && orders.length === 0) {
    return <AdminOrdersSkeleton />;
  }

  return (
    <div className="space-y-4 min-h-[calc(100dvh-4rem)]">
      <MobileStickySearchBar
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
          setCurrentPage(1);
        }}
        placeholder="Search order #, customer name, phone, city..."
      />

      {/* ── Header Strip ── */}
      <DispatchHeader queueCount={pendingQueue.length} />

      {/* ── 4 Dedicated Logistics & Dispatch KPIs ── */}
      <DispatchKpiGrid metrics={metrics} />

      {/* ── Sticky Dispatch Filter & Search Dock ── */}
      <DispatchFilterDock
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        courierFilter={courierFilter}
        setCourierFilter={setCourierFilter}
        zoneFilter={zoneFilter}
        setZoneFilter={setZoneFilter}
        viewMode={viewMode}
        setViewMode={setViewMode}
        onResetPage={() => setCurrentPage(1)}
      />

      {/* ── Queue Content: Cards View (Default Mobile, Optional Desktop) ── */}
      <div
        className={
          viewMode === "table"
            ? "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4 md:hidden"
            : "grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3.5 sm:gap-4"
        }
      >
        {filteredQueue.length === 0 ? (
          <div className="col-span-full admin-card rounded-2xl bg-card p-10 text-center text-muted-foreground flex flex-col items-center justify-center min-h-[260px]">
            <Box className="h-10 w-10 mx-auto mb-2 opacity-40 text-amber-500" />
            <p className="font-bold text-foreground text-sm">No pending dispatches found</p>
            <p className="text-xs mt-0.5">All customer orders have been handed over to riders or match no active filter.</p>
          </div>
        ) : (
          paginatedQueue.map((order) => (
            <DispatchCardItem
              key={order.id}
              order={order}
              onInspect={setSelectedOrder}
              onDispatchCourier={handleOpenDispatchModal}
              onHandoverRider={setHandoverWarningOrder}
              onPrintInvoice={setInvoiceModalOrder}
            />
          ))
        )}

        {/* Integrated Pagination Footer for Card View */}
        <OrdersPaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={filteredQueue.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          className="col-span-full"
        />
      </div>

      {/* ── Queue Content: Desktop Table View ── */}
      {viewMode === "table" && (
        <DispatchDesktopTable
          orders={paginatedQueue}
          onInspect={setSelectedOrder}
          onDispatchCourier={handleOpenDispatchModal}
          onHandoverRider={setHandoverWarningOrder}
          onPrintInvoice={setInvoiceModalOrder}
        />
      )}

      {/* Desktop Table Pagination Footer */}
      {viewMode === "table" && (
        <OrdersPaginationBar
          currentPage={currentPage}
          totalPages={totalPages}
          totalCount={filteredQueue.length}
          pageSize={pageSize}
          onPageChange={setCurrentPage}
          className="hidden md:flex mt-auto"
        />
      )}

      {/* ── Courier Tracking Assignment Modal ── */}
      <DispatchCourierModal
        order={dispatchingOrder}
        courierName={courierName}
        setCourierName={setCourierName}
        trackingCode={trackingCode}
        setTrackingCode={setTrackingCode}
        onSubmit={handleDispatchSubmit}
        onClose={() => setDispatchingOrder(null)}
      />

      {/* ── Handover Confirmation Alert Modal ── */}
      <DispatchHandoverModal
        order={handoverWarningOrder}
        onConfirm={() => {
          if (!handoverWarningOrder) return;
          updateOrderStatus(handoverWarningOrder.id, "shipped");
          setHandoverWarningOrder(null);
        }}
        onClose={() => setHandoverWarningOrder(null)}
      />

      {/* ── Order Inspection & Manifest Quick Drawer ── */}
      <DispatchDetailsDrawer
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />

      {/* ── Mobile Floating Filter Button ── */}
      <DispatchFloatingFilterFab
        position={fabPosition}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        isFiltered={courierFilter !== "all" || zoneFilter !== "all"}
      />

      {/* ── Mobile Fullscreen Dispatch Filters Modal ── */}
      <DispatchMobileFilterModal
        isOpen={showMobileFilters}
        onClose={() => setShowMobileFilters(false)}
        courierFilter={courierFilter}
        setCourierFilter={setCourierFilter}
        zoneFilter={zoneFilter}
        setZoneFilter={setZoneFilter}
        onResetPage={() => setCurrentPage(1)}
      />

      {/* ── Invoice Modal ── */}
      {invoiceModalOrder && (
        <InvoiceModal
          isOpen={Boolean(invoiceModalOrder)}
          order={invoiceModalOrder}
          onClose={() => setInvoiceModalOrder(null)}
        />
      )}
    </div>
  );
}
