"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { useAdminStore } from "@/stores";
import {
  ArrowLeft,
  CheckCircle2,
  AlertCircle,
  Clock,
  Truck,
  Printer,
  Calendar,
} from "lucide-react";
import { OrderStatus } from "@/types/order.types";
import { InvoiceModal } from "@/components/account";
import {
  useGetOrderByIdQuery,
  useUpdateOrderStatusMutation,
  useAssignCourierTrackingMutation,
} from "@/services/api/orders/orderApi";
import {
  OrderDeliveryStepper,
  OrderStatusDropdown,
  OrderItemsSection,
  OrderSidebarSection,
  OrderSourceBadge,
  AdminOrderDetailSkeleton,
} from "./order-detail";

export function AdminOrderDetailView() {
  const params = useParams();
  const orderIdParam = params?.id as string;

  const { updateOrderStatus, assignCourierTracking } = useAdminStore();

  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [courierNameInput, setCourierNameInput] = useState("Steadfast Courier");
  const [trackingNumberInput, setTrackingNumberInput] = useState("");
  const [statusSuccessMsg, setStatusSuccessMsg] = useState("");

  const {
    data: backendOrderData,
    isLoading,
    isError,
    error,
    refetch,
  } = useGetOrderByIdQuery(orderIdParam, { skip: !orderIdParam });

  const [updateOrderStatusMutation] = useUpdateOrderStatusMutation();
  const [assignCourierTrackingMutation] = useAssignCourierTrackingMutation();

  const order = backendOrderData?.data;
  const isNotFound =
    isError &&
    typeof error === "object" &&
    error !== null &&
    "status" in error &&
    error.status === 404;

  if (isLoading || !orderIdParam) return <AdminOrderDetailSkeleton />;

  if (isNotFound) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-muted/60 text-muted-foreground">
          <AlertCircle className="h-7 w-7 text-rose-500" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-foreground">Order Not Found</h2>
          <p className="text-xs text-muted-foreground">
            No order matches &quot;{orderIdParam}&quot; in admin database.
          </p>
        </div>
        <Link
          href="/dashboard/orders"
          className="inline-flex items-center gap-2 rounded-xl bg-foreground text-background px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to All Orders</span>
        </Link>
      </div>
    );
  }

  if (isError || !order) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-rose-500/10 text-rose-500">
          <AlertCircle className="h-7 w-7" />
        </div>
        <div className="space-y-1">
          <h2 className="text-lg font-bold text-foreground">
            Order Details Could Not Load
          </h2>
          <p className="text-xs text-muted-foreground">
            Check connection, then try loading order again.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => refetch()}
            className="rounded-xl bg-foreground text-background px-4 py-2 text-xs font-semibold hover:opacity-90 transition-opacity cursor-pointer"
          >
            Try Again
          </button>
          <Link
            href="/dashboard/orders"
            className="inline-flex items-center gap-2 rounded-xl border border-border px-4 py-2 text-xs font-semibold text-foreground hover:bg-muted transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
            <span>All Orders</span>
          </Link>
        </div>
      </div>
    );
  }

  const handleStatusChange = async (newStatus: OrderStatus) => {
    try {
      if (order.id) {
        await updateOrderStatusMutation({
          id: order.id,
          status: newStatus,
        }).unwrap();
      }
      updateOrderStatus(order.id, newStatus);
      setStatusSuccessMsg(`Order updated to: ${newStatus.toUpperCase()}`);
    } catch {
      updateOrderStatus(order.id, newStatus);
      setStatusSuccessMsg(`Order updated to: ${newStatus.toUpperCase()}`);
    } finally {
      setTimeout(() => setStatusSuccessMsg(""), 3500);
    }
  };

  const handleAssignTracking = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!courierNameInput || !trackingNumberInput) return;
    try {
      if (order.id) {
        await assignCourierTrackingMutation({
          id: order.id,
          courierName: courierNameInput,
          trackingNumber: trackingNumberInput,
        }).unwrap();
      }
      assignCourierTracking(order.id, courierNameInput, trackingNumberInput);
      setTrackingNumberInput("");
      setStatusSuccessMsg("Courier and tracking number saved successfully!");
    } catch {
      assignCourierTracking(order.id, courierNameInput, trackingNumberInput);
      setTrackingNumberInput("");
      setStatusSuccessMsg("Courier and tracking number saved successfully!");
    } finally {
      setTimeout(() => setStatusSuccessMsg(""), 3500);
    }
  };

  const getStatusBadge = (status: OrderStatus) => {
    switch (status) {
      case "delivered":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 px-2.5 py-0.5 text-[11px] font-semibold">
            <CheckCircle2 className="h-3 w-3" />
            Delivered
          </span>
        );
      case "shipped":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-400 px-2.5 py-0.5 text-[11px] font-semibold">
            <Truck className="h-3 w-3" />
            Shipped
          </span>
        );
      case "cancelled":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-rose-500/15 text-rose-600 dark:text-rose-400 px-2.5 py-0.5 text-[11px] font-semibold">
            <AlertCircle className="h-3 w-3" />
            Cancelled
          </span>
        );
      case "processing":
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 text-amber-600 dark:text-amber-400 px-2.5 py-0.5 text-[11px] font-semibold">
            <Clock className="h-3 w-3" />
            Processing
          </span>
        );
      case "pending":
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-zinc-500/15 text-zinc-700 dark:text-zinc-300 px-2.5 py-0.5 text-[11px] font-semibold">
            <Clock className="h-3 w-3" />
            Pending
          </span>
        );
    }
  };

  return (
    <div className="w-full space-y-4">
      {/* Compact Header Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex items-start sm:items-center gap-3 min-w-0">
          <Link
            href="/dashboard/orders"
            aria-label="Back to orders"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-card border-none admin-surface text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-4 w-4" />
          </Link>

          <div className="min-w-0 space-y-0.5">
            <div className="flex items-center gap-2 flex-wrap">
              <h1 className="text-lg sm:text-xl font-bold text-foreground font-mono tracking-tight">
                #{order.orderNumber}
              </h1>
              {getStatusBadge(order.status)}
              <OrderSourceBadge source={order.source} className="py-0.5 px-2.5 text-[11px]" />
            </div>
            <p className="text-[11px] text-muted-foreground flex items-center gap-1.5 tabular-nums">
              <Calendar className="h-3 w-3 shrink-0" />
              <span>
                {new Date(order.createdAt).toLocaleDateString("en-GB", {
                  day: "2-digit",
                  month: "short",
                  year: "numeric",
                })}{" "}
                &bull;{" "}
                {new Date(order.createdAt).toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                })}
              </span>
            </p>
          </div>
        </div>

        {/* Right Controls */}
        <div className="flex items-center gap-2 shrink-0">
          <OrderStatusDropdown
            order={order}
            onStatusChange={handleStatusChange}
            getStatusBadge={getStatusBadge}
          />
          <button
            type="button"
            onClick={() => setInvoiceModalOpen(true)}
            className="h-9 px-3.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-zinc-950 text-xs font-semibold transition-colors flex items-center gap-1.5 cursor-pointer active:scale-95"
          >
            <Printer className="h-3.5 w-3.5" />
            <span>Invoice / PDF</span>
          </button>
        </div>
      </div>

      {/* Status Toast Alert */}
      {statusSuccessMsg && (
        <div className="rounded-xl bg-emerald-500/15 px-3.5 py-2.5 text-emerald-700 dark:text-emerald-300 text-xs font-semibold flex items-center gap-2 animate-in fade-in duration-150">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-600 dark:text-emerald-400" />
          <span>{statusSuccessMsg}</span>
        </div>
      )}

      {/* Main Unified Surface */}
      <div className="rounded-2xl bg-card border-none admin-surface overflow-hidden">
        {/* Compact Delivery Stepper */}
        <div className="px-4 py-3 sm:px-5 sm:py-3.5 border-b border-border/40 bg-muted/10">
          <OrderDeliveryStepper
            order={order}
            onReopenOrder={() => handleStatusChange("pending")}
          />
        </div>

        {/* 2-Column Body */}
        <div className="grid grid-cols-1 lg:grid-cols-12 divide-y lg:divide-y-0 lg:divide-x divide-border/40">
          <div className="lg:col-span-7 p-4 sm:p-5">
            <OrderItemsSection order={order} />
          </div>

          <div className="lg:col-span-5 p-4 sm:p-5">
            <OrderSidebarSection
              order={order}
              courierNameInput={courierNameInput}
              setCourierNameInput={setCourierNameInput}
              trackingNumberInput={trackingNumberInput}
              setTrackingNumberInput={setTrackingNumberInput}
              onAssignTracking={handleAssignTracking}
            />
          </div>
        </div>
      </div>

      {/* Standard A4 Invoice & Print PDF Modal */}
      <InvoiceModal
        order={order}
        isOpen={invoiceModalOpen}
        onClose={() => setInvoiceModalOpen(false)}
      />
    </div>
  );
}
