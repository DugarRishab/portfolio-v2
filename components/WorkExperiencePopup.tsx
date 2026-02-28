/// <reference types="vite/client" />
import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Markdown from 'react-markdown';
import remarkGfm from 'remark-gfm';

interface WorkExperiencePopupProps {
	workExId: string | null;
	onClose: () => void;
}

const WorkExperiencePopup: React.FC<WorkExperiencePopupProps> = ({ workExId, onClose }) => {
	const [content, setContent] = useState<string>('');
	const [loading, setLoading] = useState<boolean>(false);

	useEffect(() => {
		if (!workExId) return;

		const loadContent = async () => {
			setLoading(true);
			try {
				// Dynamic import of markdown files
				// Vite requires explicit paths or a glob pattern for dynamic imports to work correctly
				const modules = import.meta.glob('../assets/workex/*.md', { query: '?raw', import: 'default' });

				const path = `../assets/workex/${workExId}.md`;

				if (modules[path]) {
					const mod = await modules[path]();
					setContent(mod as string);
				} else {
					console.error(`Markdown file not found for id: ${workExId}`);
					setContent('# Error\nCould not load report.');
				}

			} catch (error) {
				console.error('Error loading markdown:', error);
				setContent('# Error\nFailed to load content.');
			} finally {
				setLoading(false);
			}
		};

		loadContent();
	}, [workExId]);

	return (
		<AnimatePresence>
			{workExId && (
				<motion.div
					initial={{ opacity: 0 }}
					animate={{ opacity: 1 }}
					exit={{ opacity: 0 }}
					className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
					onClick={onClose}
				>
					<motion.div
						initial={{ scale: 0.9, opacity: 0, y: 20 }}
						animate={{ scale: 1, opacity: 1, y: 0 }}
						exit={{ scale: 0.9, opacity: 0, y: 20 }}
						onClick={(e) => e.stopPropagation()}
						className="bg-[#0a0a0a] border border-white/10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl custom-scrollbar"
					>
						{/* Header */}
						<div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/10 bg-[#0a0a0a]/80 backdrop-blur-md">
							<span className="text-sm font-medium text-gray-400 uppercase tracking-wider">Work Experience Report</span>
							<button
								onClick={onClose}
								className="p-2 text-gray-400 hover:text-white transition-colors rounded-full hover:bg-white/5"
							>
								<span className="material-icons-outlined">close</span>
							</button>
						</div>

						{/* Content */}
						<div className="p-8 md:p-12 prose prose-invert prose-purple max-w-none">
							{loading ? (
								<div className="flex items-center justify-center py-20">
									<div className="w-8 h-8 border-2 border-purple-500 border-t-transparent rounded-full animate-spin"></div>
								</div>
							) : (
								<Markdown remarkPlugins={[remarkGfm]}>{content}</Markdown>
							)}
						</div>
					</motion.div>
				</motion.div>
			)}
		</AnimatePresence>
	);
};

export default WorkExperiencePopup;
