<script setup lang="ts">
import AppArticle from '@/components/organisms/AppArticle.vue';
import NewsList from '@/components/organisms/NewsList.vue';
import { useDraftById } from '@/queries/newsitems';
import { watch } from 'vue';
import { useRoute } from 'vue-router';

const route = useRoute()

const { data: draft, isLoading, refetch } = useDraftById(route.params.id as string)


watch(
  () => route.params.id,
  () => {
    refetch()
  }
)

// TODO: Replace with fetched data
const newsitems = [
  {
    id: 1,
    status: 'SENT' as const,
    writer: {
      first_name: "Remco",
      last_name: "Minner",
    },
    title: "Lorem ipsum ksdqkflk",
    sections: [
      {
        order: 1,
        text: " Lorem ipsum dolor sit amet consectetur adipisicing elit. Exercitationem et beatae cupiditate natus blanditiis deleniti nam nihil, aspernatur modi nemo ipsam ad unde sed eius quas? Optio repudiandae vitae aut facilis amet impedit ratione aspernatur suscipit hic aperiam veniam esse, voluptas fuga nam ipsam reprehenderit molestiae velit a necessitatibus? Molestiae maxime facere, consectetur repellendus maiores illo incidunt itaque! Ipsum repellendus quia labore in dolorem tenetur itaque est recusandae pariatur? Vero velit ipsa, ab perferendis aspernatur nobis minima delectus excepturi! At voluptas aut, dolor commodi repellat fuga. Quam aut voluptatem placeat, suscipit dicta laborum tempora corrupti exercitationem, sapiente autem cupiditate pariatur."
      },
      {
        order: 2,
        text: "Dit is de tweede section"
      }
    ],
    links: [
      {
        url: "https://odisee.be",
        text: "Ga naar Odisee",
      }
    ],
    updated_at: "2025-06-01",
    image_url: "/test.png",
    image_alt: "Dit is een test",
  }
]
</script>

<template>
  <div v-if="!isLoading">
    <AppArticle :newsitem="draft?.data"></AppArticle>
    <NewsList :newsitems="newsitems"></NewsList>
  </div>
  <span v-else>Loading...</span>
</template>

<style lang="scss" scoped></style>
