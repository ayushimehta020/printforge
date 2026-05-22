import ModelsGrid from "@/app/components/ModelsGrid";
import { getDisplayNameFromSlug } from "@/app/lib/categories";
import { getModels } from "@/app/lib/models";
import { CategoryPageProps } from "@/app/types";

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { categoryName } = await params;
  const category = getDisplayNameFromSlug(categoryName);
  const models = await getModels({ category: categoryName });
  console.log(models);
  // console.log(category);

  return <ModelsGrid title={category} models={models} />;
}
