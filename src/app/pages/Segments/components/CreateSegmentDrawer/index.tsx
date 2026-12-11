import { useEffect, useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";

import { segmentsService } from "../../services/segments.service.js";
import { segmentQueryKeys } from "../../hooks/useSegments.js";
import type { CreateSegmentPayload } from "../../types/segments.types.js";

import "./create.segment.drawer.css";

interface Props {
    open: boolean;
    onClose: () => void;
}

const initialForm: CreateSegmentPayload = {
    title: "",
    name: "",
    code: "",
    description: "",
    status: "active",
};

export default function CreateSegmentDrawer({ open, onClose }: Props) {
    const queryClient = useQueryClient();
    const [form, setForm] = useState<CreateSegmentPayload>({ ...initialForm });
    const [error, setError] = useState("");
    const [confirmClose, setConfirmClose] = useState(false);

    const mutation = useMutation({
        mutationFn: segmentsService.createSegment,
        onSuccess: async () => {
            await Promise.all([
                queryClient.invalidateQueries({
                    queryKey: segmentQueryKeys.list(),
                }),
                queryClient.invalidateQueries({
                    queryKey: segmentQueryKeys.stats(),
                }),
            ]);

            setForm({ ...initialForm });
            setConfirmClose(false);
            onClose();
        },
        onError: (err: Error) => {
            setError(err.message || "Unable to create segment.");
        },
    });

    useEffect(() => {
        if (open) {
            setForm({ ...initialForm });
            setError("");
            setConfirmClose(false);
        }
    }, [open]);

    if (!open) return null;

    const isDirty = Object.entries(form).some(
        ([key, value]) =>
            value !== initialForm[key as keyof CreateSegmentPayload],
    );

    const update = <K extends keyof CreateSegmentPayload>(
        field: K,
        value: CreateSegmentPayload[K],
    ) => {
        setForm((current) => ({ ...current, [field]: value }));
    };

    const requestClose = () => {
        if (mutation.isPending) return;

        if (isDirty) {
            setConfirmClose(true);
            return;
        }

        onClose();
    };

    const discardChanges = () => {
        setForm({ ...initialForm });
        setError("");
        setConfirmClose(false);
        onClose();
    };

    const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        setError("");

        const payload: CreateSegmentPayload = {
            title: form.title.trim(),
            name: form.name.trim(),
            code: form.code.trim().toUpperCase(),
            description: form.description.trim(),
            status: form.status,
        };

        if (
            !payload.title ||
            !payload.name ||
            !payload.code ||
            !payload.description
        ) {
            setError("Please complete all fields.");
            return;
        }

        mutation.mutate(payload);
    };

    return (
        <div
            className="create-segment-overlay"
            onMouseDown={(event) => {
                if (event.target === event.currentTarget) requestClose();
            }}
        >
            <section
                className="create-segment-modal"
                role="dialog"
                aria-modal="true"
                aria-labelledby="create-segment-title"
            >
                <header className="create-segment-modal__header">
                    <div>
                        <h2 id="create-segment-title">Create Segment</h2>
                        <p>Add a new customer segment.</p>
                    </div>

                    <button
                        type="button"
                        className="create-segment-modal__close"
                        onClick={requestClose}
                        disabled={mutation.isPending}
                        aria-label="Close"
                    >
                        ×
                    </button>
                </header>

                <form onSubmit={handleSubmit}>
                    <div className="create-segment-modal__body">
                        <div className="create-segment-form-grid">
                            <label>
                                Title <span>*</span>
                                <input
                                    value={form.title}
                                    onChange={(e) => update("title", e.target.value)}
                                    placeholder="Enter segment title"
                                    maxLength={150}
                                    required
                                />
                            </label>

                            <label>
                                Name <span>*</span>
                                <input
                                    value={form.name}
                                    onChange={(e) => update("name", e.target.value)}
                                    placeholder="Enter segment name"
                                    maxLength={100}
                                    required
                                />
                            </label>

                            <label>
                                Code <span>*</span>
                                <input
                                    value={form.code}
                                    onChange={(e) =>
                                        update("code", e.target.value.toUpperCase())
                                    }
                                    placeholder="e.g. HIGH_VALUE_CUSTOMERS"
                                    maxLength={50}
                                    required
                                />
                            </label>

                            <label>
                                Status <span>*</span>
                                <select
                                    value={form.status}
                                    onChange={(e) =>
                                        update(
                                            "status",
                                            e.target.value as CreateSegmentPayload["status"],
                                        )
                                    }
                                >
                                    <option value="active">Active</option>
                                    <option value="inactive">Inactive</option>
                                    <option value="draft">Draft</option>
                                </select>
                            </label>
                        </div>

                        <label className="create-segment-description">
                            Description <span>*</span>
                            <textarea
                                value={form.description}
                                onChange={(e) =>
                                    update("description", e.target.value)
                                }
                                placeholder="Describe the purpose of this segment..."
                                rows={4}
                                maxLength={500}
                                required
                            />
                            <small>{form.description.length}/500 characters</small>
                        </label>

                        {error && (
                            <p className="create-segment-error" role="alert">
                                {error}
                            </p>
                        )}
                    </div>

                    <footer className="create-segment-modal__footer">
                        <button
                            type="button"
                            onClick={requestClose}
                            disabled={mutation.isPending}
                        >
                            Cancel
                        </button>

                        <button type="submit" disabled={mutation.isPending}>
                            {mutation.isPending ? "Creating..." : "Create Segment"}
                        </button>
                    </footer>
                </form>

                {confirmClose && (
                    <div className="create-segment-confirm-overlay">
                        <section
                            className="create-segment-confirm"
                            role="alertdialog"
                            aria-modal="true"
                            aria-labelledby="discard-title"
                        >
                            <div className="create-segment-confirm__icon">!</div>
                            <h3 id="discard-title">Discard changes?</h3>
                            <p>
                                You have unsaved changes. Are you sure you want
                                to close this form?
                            </p>

                            <div>
                                <button
                                    type="button"
                                    onClick={() => setConfirmClose(false)}
                                >
                                    Continue Editing
                                </button>
                                <button
                                    type="button"
                                    onClick={discardChanges}
                                >
                                    Discard Changes
                                </button>
                            </div>
                        </section>
                    </div>
                )}
            </section>
        </div>
    );
}