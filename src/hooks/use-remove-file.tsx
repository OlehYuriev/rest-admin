import type { IImageWithId } from 'src/types/image';
import type { Path, PathValue, UseFormSetValue } from 'react-hook-form';

import { useState, useCallback } from 'react';

export type FileType = File | string | IImageWithId;

export const useRemoveFile = <T extends { images: IImageWithId[] }>(
  initialImages: IImageWithId[],
  setValue: UseFormSetValue<T>
) => {
  const [removedFiles, setRemovedFiles] = useState<IImageWithId[]>([]);

  const handleRemoveFile = useCallback(
    (inputFile: FileType) => {
      const filtered = initialImages.filter(
        (file) => file !== inputFile && (!(file instanceof Object) || file.image?.l !== inputFile)
      );

      const removedFile = initialImages.find(
        (file) => file === inputFile || (file instanceof Object && file.image?.l === inputFile)
      );

      if (removedFile) {
        if (!(removedFile instanceof File)) {
          setRemovedFiles((prevRemovedFiles) => [...prevRemovedFiles, removedFile]);
        }
      }

      setValue('images' as Path<T>, filtered as PathValue<T, Path<T>>, { shouldValidate: true });
    },
    [initialImages, setValue]
  );

  const handleRemoveAllFiles = useCallback(() => {
    setRemovedFiles((prevRemovedFiles) => [
      ...prevRemovedFiles,
      ...initialImages.map((file) => ({ id: file.id, image: file.image })),
    ]);
    setValue('images' as Path<T>, [] as PathValue<T, Path<T>>, { shouldValidate: true });
  }, [setValue, initialImages]);

  return { handleRemoveFile, removedFiles, handleRemoveAllFiles };
};
