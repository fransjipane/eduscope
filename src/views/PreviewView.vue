<script setup lang="ts">
import IconClock from '@/components/icons/IconClock.vue';


</script>

<template>
  <main>
    <article>
      <h1>Lorem ipsum dolor sit amet, consectetur adipisicing elit. Accusamus, cumque!</h1>
      <div class="info">
        <div class="author"><span class="author-label">Remco Minner</span></div>
        <div class="posted">
          <IconClock class="clock-icon" /><time datetime="2025-05-22T22:01:22+02:00">22-05-2025 - 13:05</time>
        </div>
      </div>
      <!-- Maybe opening image -->
      <figure>
        <img
          src="https://images.pexels.com/photos/1106468/pexels-photo-1106468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
          alt="Article image">
      </figure>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam blanditiis ipsam vitae accusantium exercitationem
        id ex tenetur quod eius hic repudiandae voluptatem debitis iste magni molestiae, assumenda culpa minus
        voluptate.
      </p>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam blanditiis ipsam vitae accusantium exercitationem
        id ex tenetur quod eius hic repudiandae voluptatem debitis iste magni molestiae, assumenda culpa minus
        voluptate.
      </p>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam blanditiis ipsam vitae accusantium exercitationem
        id ex tenetur quod eius hic repudiandae voluptatem debitis iste magni molestiae, assumenda culpa minus
        voluptate.
      </p>
      <p>
        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam blanditiis ipsam vitae accusantium exercitationem
        id ex tenetur quod eius hic repudiandae voluptatem debitis iste magni molestiae, assumenda culpa minus
        voluptate.
      </p>
    </article>
    <section>
      <h2>Ook interessant</h2>
      <ul>
        <li>
          <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores, quia.</h3>
          <div class="posted">
            <IconClock class="clock-icon" /><time datetime="2025-05-22T22:01:22+02:00">22-05-2025 - 13:05</time>
          </div>
          <figure>
            <img
              src="https://images.pexels.com/photos/1106468/pexels-photo-1106468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Article image">
          </figure>
        </li>
        <li>
          <h3>Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolores, quia.</h3>
          <div class="posted">
            <IconClock class="clock-icon" /><time datetime="2025-05-22T22:01:22+02:00">22-05-2025 - 13:05</time>
          </div>
          <figure>
            <img
              src="https://images.pexels.com/photos/1106468/pexels-photo-1106468.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=1"
              alt="Article image">
          </figure>
        </li>
      </ul>
    </section>
  </main>
</template>

<style lang="scss" scoped>
h1,
h3 {
  order: 1;
}

figure {
  order: 2;
}

h1 {
  color: var(--color-accent);
  font-weight: 600;
  font-size: 1.7rem;
  line-height: 2.1rem;
  word-break: break-word;
}

figure,
img {
  aspect-ratio: 16 / 9;
  width: 100vw;
  margin-left: -1.25rem;
}

img {
  object-fit: cover;
}

figure {
  margin: 1rem 0 .5rem 0;
}

p {
  margin: .5rem 0;
  line-height: 1.5rem;
  order: 4;
}


.posted {
  display: flex;
  flex-direction: row;
  align-items: center;
  order: 3;

  .clock-icon {
    width: 1.1rem;
    color: var(--color-text-grey);
    margin-right: .3rem;
  }

  time {
    color: var(--color-text-grey);
    font-size: .9rem;
    font-weight: 400;
  }
}

article {
  padding: 1rem 0;
  margin-bottom: 1rem;
  border-bottom: var(--border-grey-thin);
  display: flex;
  flex-direction: column;

  .info {
    margin: .5rem 0;
    order: 3;

    .author-label {
      font-weight: 500;
      color: var(--color-primary);
    }
  }
}

section {
  display: flex;
  flex-direction: column;

  h2 {
    font-size: 1.2rem;
    margin-bottom: 1rem;
  }

  ul {
    display: flex;
    flex-direction: column;
    gap: 2rem;

    li {
      display: flex;
      flex-direction: column;
      position: relative;
      padding: 1rem;
      border-radius: 10px;
      box-shadow: 0px 5px 10px 0px rgba($color: #000000, $alpha: .2);

      h3 {
        order: 3;
        color: var(--color-accent);
        font-weight: 600;
        margin: .5rem 0;
      }

      figure,
      img {
        order: 1;
        width: 100%;
        border-radius: 5px;
        margin: unset;
      }

      .posted {
        order: 2;
      }
    }
  }
}
</style>
