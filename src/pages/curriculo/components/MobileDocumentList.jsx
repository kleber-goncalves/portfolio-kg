import { useId, useState } from "react";
import {
    ArrowUpRight,
    ChevronDown,
    FileText,
    Folder,
    FolderOpen,
} from "lucide-react";
import { requestUiSound } from "../../../utils/uiSfxEvents";
import "./MobileDocumentList.css";

function MobileDocumentList({ folders = [], onFileSelect }) {
    const [expandedFolderId, setExpandedFolderId] = useState(null);
    const instanceId = useId().replace(/:/g, "");

    function toggleFolder(folderId) {
        const isExpanded = expandedFolderId === folderId;
        requestUiSound(isExpanded ? "collapse" : "expand");
        setExpandedFolderId(isExpanded ? null : folderId);
    }

    return (
        <div className="mobile-document-list">
            {folders.map((folder, index) => {
                const expanded = expandedFolderId === folder.id;
                const panelId = instanceId + "-documents-" + index;
                const quantidade = folder.files.length;

                return (
                    <article
                        key={folder.id}
                        data-route-entrance="item"
                        className="mobile-document-list__category"
                        data-expanded={expanded ? "true" : "false"}
                    >
                        <h3 className="sr-only">{folder.label}</h3>

                        <button
                            type="button"
                            className="mobile-document-list__category-trigger"
                            data-ui-sfx-hover
                            aria-expanded={expanded}
                            aria-controls={panelId}
                            onClick={() => toggleFolder(folder.id)}
                        >
                            <span className="mobile-document-list__folder-icon" aria-hidden="true">
                                {expanded ? (
                                    <FolderOpen size={23} strokeWidth={1.7} />
                                ) : (
                                    <Folder size={23} strokeWidth={1.7} />
                                )}
                            </span>

                            <span className="mobile-document-list__category-copy">
                                <span className="mobile-document-list__eyebrow">
                                    {folder.eyebrow}
                                </span>
                                <span className="mobile-document-list__category-title">
                                    {folder.label}
                                </span>
                                <span className="mobile-document-list__category-meta">
                                    {folder.meta || quantidade + (quantidade === 1 ? " documento" : " documentos")}
                                </span>
                                <span className="mobile-document-list__status">
                                    {folder.status}
                                </span>
                            </span>

                            <span className="mobile-document-list__category-trailing">
                                <span className="mobile-document-list__count" aria-label={quantidade + " documentos"}>
                                    {quantidade}
                                </span>
                                <ChevronDown
                                    className="mobile-document-list__chevron"
                                    size={19}
                                    strokeWidth={1.8}
                                    aria-hidden="true"
                                />
                            </span>
                        </button>

                        <div
                            id={panelId}
                            className="mobile-document-list__panel"
                            hidden={!expanded}
                        >
                            {expanded && (
                                <ul className="mobile-document-list__files">
                                    {folder.files.map((file) => (
                                        <li key={file.id}>
                                            <button
                                                type="button"
                                                className="mobile-document-list__file"
                                                aria-label={"Abrir detalhes de " + file.name}
                                                onClick={() => onFileSelect?.(file.documento ?? file, folder)}
                                            >
                                                <span className="mobile-document-list__file-preview" aria-hidden="true">
                                                    {file.previewUrl ? (
                                                        <img
                                                            src={file.previewUrl}
                                                            alt=""
                                                            width="120"
                                                            height="85"
                                                            loading="lazy"
                                                            decoding="async"
                                                            draggable={false}
                                                        />
                                                    ) : (
                                                        <FileText size={22} strokeWidth={1.6} />
                                                    )}
                                                </span>

                                                <span className="mobile-document-list__file-copy">
                                                    <span className="mobile-document-list__file-name">
                                                        {file.name}
                                                    </span>
                                                    {file.meta && (
                                                        <span className="mobile-document-list__file-meta">
                                                            {file.meta}
                                                        </span>
                                                    )}
                                                </span>

                                                <ArrowUpRight
                                                    className="mobile-document-list__file-action"
                                                    size={18}
                                                    strokeWidth={1.8}
                                                    aria-hidden="true"
                                                />
                                            </button>
                                        </li>
                                    ))}
                                </ul>
                            )}
                        </div>
                    </article>
                );
            })}
        </div>
    );
}

export default MobileDocumentList;
