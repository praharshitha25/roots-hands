"use client";
import { ChangeEvent, FormEvent, KeyboardEvent, useEffect, useMemo, useRef, useState } from "react";
import { ImagePlus, Plus, Sparkles, X } from "lucide-react";
import AppShell from "@/components/AppShell";
import PlaceholderMedia from "@/components/PlaceholderMedia";
import ProductCard from "@/components/ProductCard";
import ToastNotification from "@/components/ToastNotification";
import { ADD_PRODUCT_EVENT } from "@/components/VoiceNav";
import { artisanProductTabs, artisans, posts, type Product, addProduct, removeProduct, updateProduct } from "@/lib/mockData";
import { useProducts } from "@/lib/productStore";
import { useAuth } from "@/context/AuthContext";
import { hasDemoData } from "@/lib/demo";
import { useT } from "@/context/LanguageContext";

const categoryOptions = ["Pottery", "Handloom", "Painting", "Bamboo", "Leather", "Block Print", "Homeware", "Textiles"] as const;

export default function ArtisanProductsPage() {
    const [tab, setTab] = useState("My Products");
    const [toast, setToast] = useState("");
    const { t } = useT();
    const [editingId, setEditingId] = useState<string | null>(null);
    const [materialInput, setMaterialInput] = useState("");
    const catalog = useProducts();
    const artisan = artisans[0];
    const { user, myArtisanId } = useAuth();
    // Existing artisans manage the demo catalog; newer accounts only see products they create.
    const ownerId = hasDemoData(user) ? artisan.id : myArtisanId ?? user?.uid ?? "";
    const [form, setForm] = useState({
        title: "",
        description: "",
        price: "",
        compareAtPrice: "",
        category: "Pottery",
        materials: [] as string[],
        stock: "1",
        heritage: "",
        dimensions: "",
        weight: "",
        shippingDays: "4",
        reelUrl: "",
        reelName: "",
        images: [] as string[],
        publishNow: true,
    });

    const myProducts = useMemo(() => catalog.filter((product) => product.artisanId === ownerId), [ownerId, catalog]);
    const editingProduct = useMemo(() => myProducts.find((product) => product.id === editingId), [editingId, myProducts]);

    const resetForm = () => {
        setEditingId(null);
        setMaterialInput("");
        setForm({
            title: "",
            description: "",
            price: "",
            compareAtPrice: "",
            category: "Pottery",
            materials: [],
            stock: "1",
            heritage: "",
            dimensions: "",
            weight: "",
            shippingDays: "4",
            reelUrl: "",
            reelName: "",
            images: [],
            publishNow: true,
        });
    };

    const startNewProduct = () => {
        resetForm();
        setTab("Add New Product");
    };

    // Voice "add product": /artisan/products?new=1 opens the add form; when already on this page the
    // voice sheet fires ADD_PRODUCT_EVENT instead (the page does not remount on a query change).
    const startNewRef = useRef(startNewProduct);
    startNewRef.current = startNewProduct;
    useEffect(() => {
        if (new URLSearchParams(window.location.search).get("new") === "1") startNewRef.current();
        const onAdd = () => startNewRef.current();
        window.addEventListener(ADD_PRODUCT_EVENT, onAdd);
        return () => window.removeEventListener(ADD_PRODUCT_EVENT, onAdd);
    }, []);

    const startEditProduct = (product: Product) => {
        setEditingId(product.id);
        setMaterialInput("");
        setForm({
            title: product.title,
            description: product.description ?? "",
            price: product.price.toString(),
            compareAtPrice: product.compareAtPrice?.toString() ?? "",
            category: product.category,
            materials: product.materials,
            stock: product.stock.toString(),
            heritage: product.heritage_info,
            dimensions: product.dimensions ?? "",
            weight: product.weight ?? "",
            shippingDays: product.shippingDays?.toString() ?? "4",
            reelUrl: product.reelUrl ?? "",
            reelName: product.reelName ?? "",
            images: product.images,
            publishNow: product.isPublished ?? true,
        });
        setTab("Add New Product");
    };

    const addMaterial = (event: KeyboardEvent<HTMLInputElement>) => {
        if (event.key !== "Enter") {
            return;
        }

        event.preventDefault();
        const value = materialInput.trim();
        if (!value) {
            return;
        }

        setForm((current) => ({
            ...current,
            materials: current.materials.includes(value) ? current.materials : [...current.materials, value],
        }));
        setMaterialInput("");
    };

    const removeMaterial = (value: string) => {
        setForm((current) => ({ ...current, materials: current.materials.filter((item) => item !== value) }));
    };

    // shortcut: blob: preview URLs only live in this tab; upload to Cloudinary when products move to Firestore.
    const handleImageUpload = (index: number, event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (!file) return;
        if (!file.type.startsWith("image/")) {
            setToast("Please choose an image file");
            return;
        }
        const previewUrl = URL.createObjectURL(file);
        setForm((current) => {
            const images = [...current.images];
            images[index] = previewUrl;
            return { ...current, images };
        });
    };

    const removeImage = (index: number) =>
        setForm((current) => {
            const images = [...current.images];
            images[index] = "";
            return { ...current, images };
        });

    const handleReelUpload = (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        if (!file) {
            setForm((current) => ({ ...current, reelUrl: "", reelName: "" }));
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setForm((current) => ({ ...current, reelUrl: previewUrl, reelName: file.name }));
    };

    const handleSave = (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();

        if (!form.title.trim()) {
            setToast("Please add a product title");
            return;
        }

        if (!form.description.trim()) {
            setToast("Please add a short description");
            return;
        }

        const price = Number(form.price);
        if (!Number.isFinite(price) || price <= 0) {
            setToast("Please add a valid price");
            return;
        }

        // Slots can be emptied out of order; keep only filled ones, first becomes the cover.
        const images = form.images.filter(Boolean);
        if (images.length === 0) {
            setToast("Please add at least one product image");
            return;
        }

        const existing = myProducts.find((product) => product.id === editingId);
        const nextProduct: Product = {
            id: existing?.id ?? `p-${Date.now()}`,
            artisanId: ownerId,
            title: form.title.trim(),
            price,
            compareAtPrice: form.compareAtPrice ? Number(form.compareAtPrice) : undefined,
            description: form.description.trim(),
            images,
            category: form.category,
            materials: form.materials,
            heritage_info: form.heritage.trim() || "Crafted by hand with culturally rooted techniques.",
            dimensions: form.dimensions.trim() || undefined,
            weight: form.weight.trim() || undefined,
            shippingDays: Number(form.shippingDays) || 4,
            stock: Number(form.stock) || 0,
            rating: existing?.rating ?? 4.7,
            reviewCount: existing?.reviewCount ?? 0,
            reelUrl: form.reelUrl || existing?.reelUrl,
            reelName: form.reelName || existing?.reelName,
            reelPoster: existing?.reelPoster ?? images[0],
            isPublished: form.publishNow,
        };

        if (existing) {
            updateProduct(existing.id, nextProduct);
            setToast("Product updated successfully");
        } else {
            addProduct(nextProduct);
            setToast(form.publishNow ? "Product published successfully" : "Product saved as draft");
        }

        resetForm();
        setTab("My Products");
    };

    const handleDelete = (productId: string) => {
        removeProduct(productId);
        setToast("Product deleted");
    };

    return (
        <AppShell role="artisan">
            <header className="flex items-center justify-between border-b border-border p-4">
                <div>
                    <h1 className="text-xl font-bold">{t("Products & Social Hub")}</h1>
                    <p className="text-sm text-textSecondary">{t("Manage your catalog in one place")}</p>
                </div>
                <button type="button" onClick={startNewProduct} className="flex cursor-pointer items-center gap-2 rounded-md bg-brand-brown px-3 py-2 text-sm font-semibold text-white hover:bg-brand-brown-dark">
                    <Plus className="h-4 w-4" />
                    {t("Add Product")}
                </button>
            </header>

            <div className="no-scrollbar flex overflow-x-auto border-b border-border px-4">
                {artisanProductTabs.map((item) => (
                    <button
                        key={item}
                        onClick={() => {
                            if (item === "Add New Product") {
                                startNewProduct();
                            } else {
                                setTab(item);
                            }
                        }}
                        className={`shrink-0 cursor-pointer border-b-2 px-4 py-3 text-sm font-semibold hover:text-primary ${tab === item ? "border-primary text-primary" : "border-transparent text-textSecondary"}`}
                    >
                        {t(item)}
                    </button>
                ))}
            </div>

            {tab === "My Products" ? (
                <section className="grid gap-3 p-4 lg:grid-cols-2 lg:gap-5 lg:p-6">
                    {myProducts.map((product) => (
                        <ProductCard
                            key={product.id}
                            product={product}
                            artisan={artisan}
                            variant="list"
                            status={product.isPublished ? "Published" : "Draft"}
                            onEdit={() => startEditProduct(product)}
                            onDelete={() => handleDelete(product.id)}
                        />
                    ))}
                </section>
            ) : null}

            {tab === "Add New Product" ? (
                <form onSubmit={handleSave} className="space-y-4 p-4 lg:p-6">
                    <div className="rounded-xl border border-brand-border bg-white/40 p-4">
                        <div className="mb-4 flex items-center gap-2">
                            <Sparkles className="h-4 w-4 text-primary" />
                            <h2 className="text-lg font-bold">{editingId ? t("Edit Product") : t("Add New Product")}</h2>
                        </div>

                        <div className="grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
                            <div className="space-y-4">
                                <div>
                                    <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Product title")}</label>
                                    <input value={form.title} onChange={(event) => setForm((current) => ({ ...current, title: event.target.value }))} required className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder={t("e.g. Blue Glazed Terracotta Vase")} />
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Description")}</label>
                                    <textarea value={form.description} onChange={(event) => setForm((current) => ({ ...current, description: event.target.value }))} required rows={4} className="min-h-28 w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder={t("Describe the product, the feel, and why it stands out")} />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Price")} ({"\u20B9"})</label>
                                        <input value={form.price} onChange={(event) => setForm((current) => ({ ...current, price: event.target.value }))} required type="number" min="1" className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder="1490" />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Compare at price")}</label>
                                        <input value={form.compareAtPrice} onChange={(event) => setForm((current) => ({ ...current, compareAtPrice: event.target.value }))} type="number" min="1" className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder="1990" />
                                    </div>
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Category")}</label>
                                        <select value={form.category} onChange={(event) => setForm((current) => ({ ...current, category: event.target.value }))} className="w-full cursor-pointer rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary">
                                            {categoryOptions.map((option) => (
                                                <option key={option} value={option}>
                                                    {t(option)}
                                                </option>
                                            ))}
                                        </select>
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Stock quantity")}</label>
                                        <input value={form.stock} onChange={(event) => setForm((current) => ({ ...current, stock: event.target.value }))} type="number" min="0" className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder="12" />
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Materials")}</label>
                                    <input value={materialInput} onChange={(event) => setMaterialInput(event.target.value)} onKeyDown={addMaterial} className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder={t("Type a material and press Enter")} />
                                    <div className="mt-2 flex flex-wrap gap-2">
                                        {form.materials.map((material) => (
                                            <button key={material} type="button" onClick={() => removeMaterial(material)} className="flex cursor-pointer items-center gap-1 rounded-full bg-brand-terracotta px-3 py-1 text-xs font-semibold text-white">
                                                {material} <X className="h-3 w-3" />
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div>
                                    <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Heritage / Story")}</label>
                                    <textarea value={form.heritage} onChange={(event) => setForm((current) => ({ ...current, heritage: event.target.value }))} rows={3} className="min-h-24 w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder={t("Add the cultural context behind the craft")} />
                                </div>

                                <div className="grid gap-4 sm:grid-cols-2">
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Dimensions")}</label>
                                        <input value={form.dimensions} onChange={(event) => setForm((current) => ({ ...current, dimensions: event.target.value }))} className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder="24 x 14 cm" />
                                    </div>
                                    <div>
                                        <label className="mb-1 block text-sm font-semibold text-textPrimary">{t("Weight")}</label>
                                        <input value={form.weight} onChange={(event) => setForm((current) => ({ ...current, weight: event.target.value }))} className="w-full rounded-md border border-brand-border bg-white p-3 outline-none hover:border-primary focus:border-primary" placeholder="780 g" />
                                    </div>
                                </div>
                            </div>
 
                            <div className="space-y-4">
                                <div className="rounded-md border border-brand-border bg-white p-3">
                                    <div className="mb-2 flex items-center justify-between">
                                        <p className="text-sm font-semibold">{t("Image gallery")}</p>
                                        <span className="text-xs text-textSecondary">{t("{count} slots", { count: 5 })}</span>
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        {Array.from({ length: 5 }).map((_, index) => (
                                            <div key={index} className="overflow-hidden rounded-md border border-border">
                                                <label className="relative block cursor-pointer transition hover:opacity-90">
                                                    {form.images[index] ? (
                                                        <PlaceholderMedia label={t("Image {n}", { n: index + 1 })} ratio="square" tone={index === 0 ? "clay" : "amber"} src={form.images[index]} />
                                                    ) : (
                                                        <span className="flex aspect-square w-full flex-col items-center justify-center gap-2 border-b border-dashed border-border bg-surface text-xs font-semibold text-textSecondary">
                                                            <ImagePlus className="h-6 w-6 text-primary" aria-hidden />
                                                            {t("Upload image")}
                                                        </span>
                                                    )}
                                                    {index === 0 ? <span className="absolute left-2 top-2 rounded-full bg-brand-terracotta px-2 py-1 text-[10px] font-semibold text-white">{t("Cover Image")}</span> : null}
                                                    <input type="file" accept="image/*" onChange={(event) => handleImageUpload(index, event)} className="sr-only" aria-label={t("Upload image {n}", { n: index + 1 })} />
                                                </label>
                                                <div className="flex items-center justify-between gap-2 px-2 py-2 text-[11px] font-semibold text-textSecondary">
                                                    <span>{t("Slot {n}", { n: index + 1 })}</span>
                                                    {form.images[index] ? (
                                                        <button type="button" onClick={() => removeImage(index)} className="cursor-pointer text-red-500 hover:underline">
                                                            {t("Remove")}
                                                        </button>
                                                    ) : null}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                </div>
 
                                <div className="rounded-md border border-brand-border bg-white p-3">
                                    <div className="mb-2 flex items-center justify-between">
                                        <div>
                                            <p className="text-sm font-semibold">{t("Product reel")}</p>
                                            <p className="text-xs text-textSecondary">{t("Add a short reel to highlight the craft")}</p>
                                        </div>
                                        <span className="text-xs text-textSecondary">{t("Optional")}</span>
                                    </div>
                                    {form.reelUrl ? (
                                        <div className="mb-3 overflow-hidden rounded-md border border-border bg-black">
                                            <video controls muted playsInline loop preload="metadata" poster={editingProduct?.reelPoster ?? editingProduct?.images[0] ?? form.images[0] ?? "/images/posts/post1-1.webp"} className="w-full" src={form.reelUrl} />
                                        </div>
                                    ) : (
                                        <div className="mb-3 rounded-md border border-dashed border-border bg-surface px-4 py-8 text-center text-sm text-textSecondary">
                                            {t("Upload a short reel to showcase the product")}
                                        </div>
                                    )}
                                    <label className="flex cursor-pointer items-center justify-center rounded-md border border-brand-brown bg-background px-4 py-3 text-sm font-semibold text-brand-brown transition hover:bg-brand-brown hover:text-white">
                                        <span>{form.reelUrl ? t("Replace reel") : t("Choose reel video")}</span>
                                        <input type="file" accept="video/*" onChange={handleReelUpload} className="sr-only" />
                                    </label>
                                    {form.reelUrl ? (
                                        <button type="button" onClick={() => setForm((current) => ({ ...current, reelUrl: "", reelName: "" }))} className="mt-3 w-full rounded-md border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700 transition hover:bg-red-100">
                                            {t("Remove reel")}
                                        </button>
                                    ) : null}
                                </div>
 
                                <div className="rounded-md border border-brand-border bg-white p-3">
                                    <p className="text-sm font-semibold">{t("Shipping")}</p>
                                    <div className="mt-3 flex items-center gap-3">
                                        <span className="text-sm text-textSecondary">{t("Ships in")}</span>
                                        <input value={form.shippingDays} onChange={(event) => setForm((current) => ({ ...current, shippingDays: event.target.value }))} type="number" min="1" className="w-20 rounded-md border border-border p-2 text-sm outline-none hover:border-primary focus:border-primary" />
                                        <span className="text-sm text-textSecondary">{t("days")}</span>
                                    </div>
                                </div>

                                <div className="rounded-md border border-brand-border bg-white p-3">
                                    <p className="text-sm font-semibold">{t("Visibility")}</p>
                                    <div className="mt-3 flex gap-2">
                                        <button type="button" onClick={() => setForm((current) => ({ ...current, publishNow: true }))} className={`flex-1 rounded-md border px-3 py-2 text-sm font-semibold ${form.publishNow ? "border-primary bg-primaryLight text-primary" : "border-border text-textSecondary"}`}>
                                            {t("Publish now")}
                                        </button>
                                        <button type="button" onClick={() => setForm((current) => ({ ...current, publishNow: false }))} className={`flex-1 rounded-md border px-3 py-2 text-sm font-semibold ${!form.publishNow ? "border-primary bg-primaryLight text-primary" : "border-border text-textSecondary"}`}>
                                            {t("Save as Draft")}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        <button type="submit" className="mt-5 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md bg-brand-brown px-4 py-3 font-semibold text-white transition hover:bg-brand-brown-dark">
                            {editingId ? t("Save Changes") : t("Publish Product")}
                        </button>
                    </div>
                </form>
            ) : null}

            {tab === "Posts / Reels" ? (
                <section className="grid grid-cols-3 gap-1 p-1 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 lg:gap-2 lg:p-4">
                    {posts.filter((post) => post.artisanId === artisan.id).concat(posts.slice(0, 5)).map((post, index) => (
                        <div key={`${post.id}-${index}`} className="relative overflow-hidden rounded-md border border-border">
                            <PlaceholderMedia label={post.mediaType === "reel" ? t("Craft Reel") : t("Handmade Craft")} ratio="square" tone={index % 2 === 0 ? "amber" : "clay"} src={post.thumbnail} />
                            {post.mediaType === "reel" ? <span className="absolute right-2 top-2 rounded-full bg-brand-terracotta p-1 text-white">?</span> : null}
                        </div>
                    ))}
                </section>
            ) : null}

            {toast ? <ToastNotification message={toast} type="success" onDismiss={() => setToast("")} /> : null}
        </AppShell>
    );
}

